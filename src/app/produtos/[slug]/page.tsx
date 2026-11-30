import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calculator, ExternalLink, Star } from "lucide-react";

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
    <div className="container space-y-8 py-10">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link href="/produtos">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao catálogo
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg border bg-card">
          <Image
            src={product.imageUrl}
            alt={`${product.name} — ${product.brand}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-10"
            priority
          />
          {product.badge ? (
            <Badge variant="warning" className="absolute left-4 top-4 shadow-sm">
              {product.badge}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            {category ? (
              <Link
                href={`/produtos?categoria=${category.slug}`}
                className="text-xs font-bold uppercase tracking-wide text-dose hover:underline"
              >
                {category.name}
              </Link>
            ) : null}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-base font-semibold text-muted-foreground">
              {product.brand}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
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

          <div className="rounded-lg bg-dose-soft px-5 py-4">
            <p className="text-xs font-bold uppercase tracking-wide text-dose">
              Custo por dose
            </p>
            <p className="flex items-baseline gap-1 text-dose">
              <span className="text-4xl font-extrabold tabular-nums">
                {formatBRL(costPerDose)}
              </span>
              <span className="text-base font-bold">/ dose</span>
            </p>
            <p className="text-xs text-muted-foreground">
              {product.totalServings} doses por pote · dose de{" "}
              {product.servingSizeDesc}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Menor preço encontrado
            </span>
            <span className="text-lg font-bold tabular-nums">
              {formatBRL(bestPrice)}
            </span>
          </div>

          {bestOffer ? (
            <Button asChild variant="dose" size="lg" className="w-full">
              <a
                href={`/api/out/${bestOffer.id}`}
                target="_blank"
                rel="nofollow sponsored noopener"
              >
                <ExternalLink className="h-4 w-4" />
                {storeCtaLabel(bestOffer.store)}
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
        <CardContent className="space-y-3 p-6">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-dose" />
            <h2 className="text-lg font-bold">Como calculamos</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Dividimos o preço do pote pela quantidade de doses informada pelo
            fabricante. É a única forma honesta de comparar produtos com
            tamanhos e porções diferentes.
          </p>
          <div className="rounded-lg border bg-muted/40 px-4 py-3 font-mono text-sm">
            {formatBRL(bestPrice)} ÷ {product.totalServings} doses (
            {product.servingSizeDesc}) ={" "}
            <span className="font-bold text-dose">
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
        <h2 className="text-xl font-extrabold tracking-tight">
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
              <Card key={offer.id} className={isBest ? "border-dose/40" : undefined}>
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-base font-bold">{offer.store}</p>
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
                    <span className="text-lg font-bold tabular-nums">
                      {formatBRL(offer.priceInCents)}
                    </span>
                    <Button asChild variant={isBest ? "dose" : "outline"}>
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
    </div>
  );
}
