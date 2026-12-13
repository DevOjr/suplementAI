import { NextResponse } from "next/server";

import { findOfferById } from "@/data/mock-products";
import { findRealOfferById } from "@/data/real-products";
import { getClientIp, hashIp, isLikelyBot } from "@/lib/analytics";
import { prisma } from "@/lib/prisma";

/**
 * Redirecionamento de saída para a loja parceira.
 *
 * Fluxo (Fase 2):
 * 1. Busca a oferta pelo `offerId` no PostgreSQL via Prisma.
 * 2. Registra um `ClickEvent` anonimizado (hash SHA-256 do IP com salt) de
 *    forma **não bloqueante**: falha de tracking nunca impede a saída.
 * 3. Responde 302 para a URL da loja com `Cache-Control: no-store`.
 *
 * Oferta inexistente → 302 para `/produtos` (mantém o usuário no funil), nunca
 * um beco sem saída. O destino nunca vem do cliente — apenas do registro da
 * oferta — o que evita open redirect.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ offerId: string }> },
) {
  const { offerId } = await params;

  let destination: string | null = null;
  let trackedOfferId: string | null = null;

  try {
    const offer = await prisma.offer.findUnique({ where: { id: offerId } });

    if (offer) {
      destination = offer.affiliateUrl;
      trackedOfferId = offer.id;
    }
  } catch (error) {
    // Banco indisponível: mantém as saídas funcionando com o catálogo de
    // referência, sem persistir o clique (não há oferta persistida).
    console.error(
      "[api/out] Falha ao buscar oferta no banco; usando fallback.",
      error,
    );

    const fallback = findOfferById(offerId);
    if (fallback) {
      destination = fallback.url;
    }
  }

  if (!destination) {
    // Oferta real ainda não persistida no banco (seed pendente): a saída
    // funciona pelo cadastro versionado, sem ClickEvent até o seed rodar.
    const real = findRealOfferById(offerId);
    if (real) {
      destination = real.url;
    }
  }

  if (!destination) {
    return NextResponse.redirect(new URL("/produtos", request.url), {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
  }

  if (trackedOfferId) {
    try {
      const userAgent = request.headers.get("user-agent");

      if (!isLikelyBot(userAgent)) {
        const requestUrl = new URL(request.url);

        await prisma.clickEvent.create({
          data: {
            offerId: trackedOfferId,
            ipHash: hashIp(getClientIp(request.headers)),
            userAgent,
            referer: request.headers.get("referer"),
            utmSource: requestUrl.searchParams.get("utm_source"),
            utmMedium: requestUrl.searchParams.get("utm_medium"),
            utmCampaign: requestUrl.searchParams.get("utm_campaign"),
          },
        });
      }
    } catch (error) {
      console.error(
        "[api/out] Falha ao registrar clique; redirect mantido.",
        error,
      );
    }
  }

  return NextResponse.redirect(destination, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
