import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calculator, ExternalLink, Star } from "lucide-react";

import { ProductStickyCtaLoader } from "@/components/product-sticky-cta-loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  fetchCategoryBySlug,
  fetchProductBySlug,
  fetchProducts,
  getBestOffer,
  getProductCostPerDose,
  storeCtaLabel,
} from "@/lib/catalog";
import { calculateCostPerDose, formatBRL } from "@/lib/pricing";

// Revalida a ficha a cada minuto: preço e disponibilidade vêm do banco.
export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  const costPerDose = getProductCostPerDose(product);

  return {
    title: `${product.name} — ${product.brand}`,
    description: `${product.name} (${product.brand}) com custo por dose de ${formatBRL(
      costPerDose,
    )}. Veja a matemática completa e o menor preço entre as lojas parceiras.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = await fetchCategoryBySlug(product.categorySlug);
  const bestOffer = getBestOffer(product);
  const costPerDose = getProductCostPerDose(product);
  const bestPrice = bestOffer?.priceInCents ?? 0;

  return (
    <div className="container space-y-8 py-10 pb-28 md:pb-10">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link href="/produtos">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao catálogo
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]">
          <Image
            src={product.imageUrl}
            alt={`${product.name} — ${product.brand}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-10"
            priority
          />
          {product.badge ? (
            <Badge variant="warning" className="absolute left-4 top-4">
              {product.badge}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            {category ? (
              <Link
                href={`/produtos?categoria=${category.slug}`}
                className="text-xs font-bold uppercase tracking-wide text-[#2F64D6] hover:underline"
              >
                {category.name}
              </Link>
            ) : null}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-base font-semibold text-muted-foreground">
              {product.brand}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 fill-[#FFD90F] text-[#e0b900]" />
            <span className="font-semibold tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              ({product.reviewCount} avaliações)
            </span>
          </div>

          <p className="text-sm text-muted-foreground">
            {product.description}
          </p>

          {/* Protagonista: custo por dose acima do preço total do pote. */}
          <div className="rounded-2xl border border-[#FFD90F] bg-[#FFD90F]/25 px-5 py-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
              Custo por dose
            </p>
            <p className="flex items-baseline gap-1 text-slate-950">
              <span className="text-5xl font-extrabold leading-none tabular-nums">
                {formatBRL(costPerDose)}
              </span>
              <span className="text-base font-bold text-slate-700">
                / dose
              </span>
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              {product.totalServings} doses por pote · dose de{" "}
              {product.servingSizeDesc}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Menor preço encontrado</span>
            <span className="text-lg font-bold tabular-nums text-slate-500">
              {formatBRL(bestPrice)}
            </span>
          </div>

          {bestOffer ? (
            <Button asChild size="lg" className="group w-full">
              <a
                href={`/api/out/${bestOffer.id}`}
                target="_blank"
                rel="nofollow sponsored noopener"
              >
                <ExternalLink className="h-4 w-4" />
                {storeCtaLabel(bestOffer.store)}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </Button>
          ) : (
            <Button variant="secondary" size="lg" className="w-full" disabled>
              Sem oferta disponível
            </Button>
          )}

          <p className="text-xs text-muted-foreground">
            Link de afiliado: podemos receber comissão pela compra, sem custo
            adicional para você. Preço e disponibilidade são definidos pela
            loja.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="space-y-3 pt-6">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-[#2F64D6]" />
            <h2 className="text-lg font-extrabold text-slate-950">
              Como calculamos
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Dividimos o preço do pote pela quantidade de doses informada pelo
            fabricante. É a única forma honesta de comparar produtos com
            tamanhos e porções diferentes.
          </p>
          <div className="rounded-xl bg-slate-50 px-4 py-3 font-mono text-sm text-slate-700">
            {formatBRL(bestPrice)} ÷ {product.totalServings} doses (
            {product.servingSizeDesc}) ={" "}
            <span className="font-bold text-slate-950">
              {formatBRL(costPerDose)} por dose
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Referência: {formatBRL(calculateCostPerDose(1000, product.totalServings))} por dose
            a cada R$ 10,00 de preço.
          </p>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold tracking-tight text-slate-950">
          Comparativo de ofertas
        </h2>
        <div className="space-y-3">
          {product.offers.map((offer) => {
            const offerCostPerDose = calculateCostPerDose(
              offer.priceInCents,
              product.totalServings,
            );
            const isBest = offer.id === bestOffer?.id;

            return (
              <Card
                key={offer.id}
                className={
                  isBest
                    ? "ring-1 ring-[#FFD90F]"
                    : undefined
                }
              >
                <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-base font-bold text-slate-950">
                        {offer.store}
                      </p>
                      {isBest ? (
                        <Badge variant="dose">Menor custo</Badge>
                      ) : null}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatBRL(offerCostPerDose)} por dose ·{" "}
                      {offer.inStock ? "Em estoque" : "Indisponível"}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 sm:justify-end">
                    <span className="text-lg font-bold tabular-nums text-slate-950">
                      {formatBRL(offer.priceInCents)}
                    </span>
                    <Button asChild variant={isBest ? "default" : "outline"}>
                      <a
                        href={`/api/out/${offer.id}`}
                        target="_blank"
                        rel="nofollow sponsored noopener"
                      >
                        Ir para {offer.store}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Separator />
        <p className="text-xs text-muted-foreground">
          Preços de referência do catálogo, atualizados em{" "}
          {product.offers[0]?.collectedAt ?? "—"}. Preço e disponibilidade são
          definidos pela loja e podem mudar a qualquer momento.
        </p>
      </section>

      {/* Sticky CTA mobile — só no cliente, reforça o custo por dose. */}
      {bestOffer ? (
        <ProductStickyCtaLoader
          offerId={bestOffer.id}
          ctaLabel="Ver oferta"
          costPerDoseLabel={formatBRL(costPerDose)}
          servingSizeDesc={product.servingSizeDesc}
        />
      ) : null}
    </div>
  );
}
