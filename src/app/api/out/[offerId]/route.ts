import { NextResponse } from "next/server";

import { findOfferById } from "@/data/mock-products";

/**
 * Redirecionamento de saída para a loja parceira.
 *
 * Fase 1: busca a oferta no catálogo mock e responde com 302.
 * Fase 2: registrar um ClickEvent anonimizado (ipHash SHA-256 com salt)
 * antes do redirect, sem bloquear a saída em caso de falha.
 *
 * O destino nunca vem do cliente — apenas do registro da oferta.
 * Isso evita open redirect.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ offerId: string }> },
) {
  const { offerId } = await params;
  const offer = findOfferById(offerId);

  if (!offer) {
    return NextResponse.json(
      { error: "Oferta não encontrada" },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.redirect(offer.url, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
