import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingDown } from "lucide-react";

import { CurationCriteria } from "@/components/curation-criteria";
import { ProductCard } from "@/components/product-card";
import { ScrollSupplementStageLoader } from "@/components/three/scroll-supplement-stage-loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  fetchCategories,
  fetchProducts,
  getProductCostPerDose,
} from "@/lib/catalog";
import { formatBRL } from "@/lib/pricing";

// Revalida o catálogo a cada minuto: os preços vêm do banco e mudam.
export const revalidate = 60;

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    fetchCategories(),
    fetchProducts(),
  ]);
  const featured = products.filter((product) => Boolean(product.badge));
  const ordered = [...featured].sort(
    (a, b) => getProductCostPerDose(a) - getProductCostPerDose(b),
  );
  const comparable = products
    .filter((product) => product.offers.length > 0)
    .sort((a, b) => getProductCostPerDose(a) - getProductCostPerDose(b));
  const comparisonProducts =
    comparable.length > 1
      ? [comparable[0], comparable[comparable.length - 1]]
      : [comparable[0], comparable[0]];
  const highestCostPerDose = comparable.length
    ? getProductCostPerDose(comparable[comparable.length - 1])
    : 0;
  const comparison = comparisonProducts.map((product, index) => ({
    name: product?.name ?? `Produto ${index + 1}`,
    costPerDose: product
      ? formatBRL(getProductCostPerDose(product))
      : "—",
    scale: product
      ? highestCostPerDose > 0
        ? 0.72 + (getProductCostPerDose(product) / highestCostPerDose) * 0.4
        : 0.88
      : 0.88,
  })) as [
    { name: string; costPerDose: string; scale: number },
    { name: string; costPerDose: string; scale: number },
  ];

  return (
    <>
      {/* HERO — dobra compacta, alto contraste e palco 3D do pote de suplemento. */}
      <section className="relative overflow-hidden">
        {/* Auras atmosféricas suaves da paleta. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-24 h-80 w-80 rounded-full bg-[#FFD90F]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#70D1FE]/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#F14E95]/20 blur-3xl"
        />

        <div className="container relative grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="space-y-6">
            <Badge variant="dose" className="gap-1.5 py-1.5">
              <TrendingDown className="h-3.5 w-3.5" />
              Curadoria por custo por dose
            </Badge>

            <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Pare de comparar o preço do pote. Compare{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10">o preço de cada dose</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-[#FFD90F]/70 sm:h-4"
                />
              </span>
              .
            </h1>

            <p className="text-base font-medium text-slate-600 sm:text-lg">
              Dois potes de 300g podem custar valores bem diferentes e ainda
              assim render exatamente o mesmo número de doses. O SuplementAI
              normaliza dose e preço para mostrar qual produto custa menos por
              dose — e onde ele está mais barato hoje.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="dose" className="group">
                <Link href="/produtos">
                  Ver catálogo completo
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/produtos?ordenar=cost-per-dose">
                  Menor custo por dose
                </Link>
              </Button>
            </div>

            <p className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <ShieldCheck className="h-4 w-4 text-[#2F64D6]" />
              {categories.length} categorias · Shopee, Mercado Livre e Amazon ·
              sem cadastro
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2F64D6]">
              Comparação transparente
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Compare o custo por dose com dados do catálogo, sem se guiar
              apenas pelo tamanho ou preço do pote.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {comparison.map((product, index) => (
                <div
                  key={`${product.name}-${index}`}
                  className="min-w-0 rounded-2xl bg-slate-50 p-3"
                >
                  <p className="truncate text-xs font-semibold text-slate-600">
                    {product.name}
                  </p>
                  <p className="mt-1 truncate text-sm font-extrabold tabular-nums text-slate-950">
                    {product.costPerDose}
                    <span className="text-xs font-semibold text-slate-500">
                      {" "}
                      / dose
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container space-y-6 py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Produtos em destaque
            </h2>
            <p className="text-sm text-slate-600">
              Seleção curada de {categories.length} categorias, ordenada por
              custo por dose.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="group">
            <Link href="/produtos">
              Ver todos
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      <ScrollSupplementStageLoader comparison={comparison} />

      {/* Critérios de curadoria — mascotes oficiais integrados com tom adulto. */}
      <CurationCriteria />

      <section className="container py-12">
        <Card className="relative overflow-hidden border-transparent bg-gradient-to-br from-[#2F64D6] to-[#1b3f96] text-white shadow-[0_20px_50px_-24px_rgba(47,100,214,0.9)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FFD90F]/30 blur-3xl"
          />
          <CardContent className="relative flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-lg font-extrabold">
                Pronto para descobrir qual dose custa menos?
              </p>
              <p className="text-sm font-medium text-white/80">
                O catálogo é atualizado com o menor preço encontrado por oferta.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              variant="dose"
              className="group w-full sm:w-auto"
            >
              <Link href="/produtos">
                Comparar produtos
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
