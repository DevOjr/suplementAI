import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  FlaskConical,
  Store,
  TrendingDown,
} from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  fetchCategories,
  fetchFeaturedProducts,
  getBestOffer,
  getProductCostPerDose,
} from "@/lib/catalog";
import { formatBRL } from "@/lib/pricing";

// Revalida o catálogo a cada minuto: os preços vêm do banco e mudam.
export const revalidate = 60;

const methodology = [
  {
    icon: Calculator,
    title: "Custo por dose",
    description:
      "Normalizamos o preço do pote pela quantidade de doses para comparar produtos com tamanhos e porções diferentes sem distorção.",
  },
  {
    icon: FlaskConical,
    title: "Pureza e laudo",
    description:
      "Damos prioridade a fabricantes que publicam laudo de análise. O critério passa a filtrar a curadoria por completo quando a coleta de dados real entrar em produção.",
  },
  {
    icon: Store,
    title: "Loja oficial",
    description:
      "Cada link de saída leva à loja parceira oficial com o menor preço encontrado — sem redirecionamento intermediário e com aviso de afiliado visível.",
  },
];

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    fetchCategories(),
    fetchFeaturedProducts(),
  ]);
  const spotlight = [...featured].sort(
    (a, b) => getProductCostPerDose(a) - getProductCostPerDose(b),
  )[0];
  const spotlightOffer = spotlight ? getBestOffer(spotlight) : undefined;

  return (
    <>
      <section className="border-b bg-card">
        <div className="container grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <Badge variant="dose" className="gap-1.5 py-1">
              <TrendingDown className="h-3.5 w-3.5" />
              Curadoria por custo por dose
            </Badge>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Pare de comparar o preço do pote. Compare{" "}
              <span className="text-dose">o preço de cada dose</span>.
            </h1>

            <p className="text-base text-muted-foreground sm:text-lg">
              Dois potes de 300g podem custar valores bem diferentes e ainda
              assim render exatamente o mesmo número de doses. O SuplementAI
              normaliza dose e preço para mostrar qual produto custa menos por
              dose — e onde ele está mais barato hoje.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/produtos">
                  Ver catálogo completo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/produtos?ordenar=cost-per-dose">
                  Menor custo por dose
                </Link>
              </Button>
            </div>
          </div>

          {spotlight && spotlightOffer ? (
            <Card className="border-2 border-dose/20">
              <CardContent className="space-y-4 p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Exemplo do catálogo
                </p>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {spotlight.brand}
                  </p>
                  <p className="text-lg font-bold leading-snug">
                    {spotlight.name}
                  </p>
                </div>

                <div className="rounded-lg bg-dose-soft px-4 py-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-dose">
                    Custo por dose
                  </p>
                  <p className="flex items-baseline gap-1 text-dose">
                    <span className="text-4xl font-extrabold tabular-nums">
                      {formatBRL(getProductCostPerDose(spotlight))}
                    </span>
                    <span className="text-sm font-bold">/ dose</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    dose de {spotlight.servingSizeDesc} ·{" "}
                    {spotlight.totalServings} doses por pote
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Pote completo ({spotlightOffer.store})
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatBRL(spotlightOffer.priceInCents)}
                  </span>
                </div>

                <Button asChild variant="outline" className="w-full">
                  <Link href={`/produtos/${spotlight.slug}`}>
                    Ver ficha técnica
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </section>

      <section className="container space-y-6 py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Produtos em destaque
            </h2>
            <p className="text-sm text-muted-foreground">
              Seleção curada de {categories.length} categorias, ordenada por
              custo por dose.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link href="/produtos">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...featured]
            .sort(
              (a, b) => getProductCostPerDose(a) - getProductCostPerDose(b),
            )
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>

      <section className="border-t bg-card">
        <div className="container space-y-6 py-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Metodologia SuplementAI
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Três critérios definem o que entra no catálogo e como os produtos
              são ordenados.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {methodology.map((item) => (
              <Card key={item.title} className="h-full">
                <CardContent className="space-y-3 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-dose-soft text-dose">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-start gap-3 rounded-lg border bg-background p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-base font-bold">
                Pronto para descobrir qual dose custa menos?
              </p>
              <p className="text-sm text-muted-foreground">
                O catálogo é atualizado com o menor preço encontrado por oferta.
              </p>
            </div>
            <Button asChild variant="dose" className="w-full sm:w-auto">
              <Link href="/produtos">
                Comparar produtos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
