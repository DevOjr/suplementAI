import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingDown } from "lucide-react";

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

/** Os 3 pilares do comparador, cada um com o seu mascote oficial. */
const methodology = [
  {
    mascote: "/images/brand/mascote-cientista.png",
    alt: "Mascote cientista do SuplementAI segurando um frasco",
    title: "Custo por dose & pureza",
    description:
      "Normalizamos o preço do pote pela quantidade de doses e priorizamos fabricantes que publicam laudo. O número que importa é o que você paga por cada dose.",
  },
  {
    mascote: "/images/brand/mascote-ofertas.png",
    alt: "Mascote caçador de ofertas do SuplementAI",
    title: "Caça ao menor preço",
    description:
      "Varremos Shopee, Mercado Livre e Amazon para achar o menor preço real de cada oferta — e te mandamos direto para a loja oficial, sem intermediário.",
  },
  {
    mascote: "/images/brand/mascote-coach.png",
    alt: "Mascote coach do SuplementAI",
    title: "Curadoria sem enrolação",
    description:
      "Sem promessa mágica e sem jargão de marketing. Comparamos o que dá para comparar e mostramos a matemática aberta antes de você clicar.",
  },
];

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    fetchCategories(),
    fetchFeaturedProducts(),
  ]);
  const ordered = [...featured].sort(
    (a, b) => getProductCostPerDose(a) - getProductCostPerDose(b),
  );
  const spotlight = ordered[0];
  const spotlightOffer = spotlight ? getBestOffer(spotlight) : undefined;

  return (
    <>
      {/* HERO — dobra mobile compacta, alto contraste, foco no custo por dose. */}
      <section className="border-b-2 border-black bg-brand-cream">
        <div className="container grid gap-8 py-10 sm:py-12 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="space-y-5">
            <Badge variant="dose" className="gap-1.5 py-1">
              <TrendingDown className="h-3.5 w-3.5" />
              Curadoria por custo por dose
            </Badge>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Pare de comparar o preço do pote. Compare{" "}
              <span className="inline-block bg-brand-yellow px-1.5 text-black shadow-[3px_3px_0_0_#000]">
                o preço de cada dose
              </span>
              .
            </h1>

            <p className="text-base font-medium text-foreground/80 sm:text-lg">
              Dois potes de 300g podem custar valores bem diferentes e ainda
              assim render exatamente o mesmo número de doses. O SuplementAI
              normaliza dose e preço para mostrar qual produto custa menos por
              dose — e onde ele está mais barato hoje.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="dose">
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

            <p className="text-xs font-semibold text-foreground/60">
              {categories.length} categorias · comparamos em Shopee, Mercado
              Livre e Amazon · sem cadastro
            </p>
          </div>

          {spotlight && spotlightOffer ? (
            <div className="relative mx-auto w-full max-w-md">
              <Image
                src="/images/brand/mascote-cientista.png"
                alt="Mascote cientista do SuplementAI"
                width={160}
                height={160}
                className="pointer-events-none absolute -right-2 -top-12 z-10 h-24 w-24 object-contain drop-shadow-[0_4px_0_#000] sm:h-32 sm:w-32"
                priority
              />

              <Card className="relative rounded-2xl border-2 border-black bg-white shadow-[6px_6px_0_0_#000]">
                <CardContent className="space-y-4 p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wide text-foreground/60">
                    Exemplo do catálogo
                  </p>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-foreground/60">
                      {spotlight.brand}
                    </p>
                    <p className="text-lg font-bold leading-snug">
                      {spotlight.name}
                    </p>
                  </div>

                  <div className="rounded-2xl border-2 border-black bg-brand-yellow px-4 py-4 shadow-[4px_4px_0_0_#000]">
                    <p className="text-xs font-bold uppercase tracking-wide text-black/70">
                      Custo por dose
                    </p>
                    <p className="flex items-baseline gap-1 text-black">
                      <span className="text-4xl font-extrabold tabular-nums">
                        {formatBRL(getProductCostPerDose(spotlight))}
                      </span>
                      <span className="text-sm font-bold">/ dose</span>
                    </p>
                    <p className="text-xs font-semibold text-black/70">
                      dose de {spotlight.servingSizeDesc} ·{" "}
                      {spotlight.totalServings} doses por pote
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground/70">
                      Pote completo ({spotlightOffer.store})
                    </span>
                    <span className="font-semibold tabular-nums text-foreground/70">
                      {formatBRL(spotlightOffer.priceInCents)}
                    </span>
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    <Link href={`/produtos/${spotlight.slug}`}>
                      Ver ficha técnica
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : null}
        </div>
      </section>

      <section className="container space-y-6 py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Produtos em destaque
            </h2>
            <p className="text-sm text-foreground/70">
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
          {ordered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* METODOLOGIA — os 3 pilares, cada um com o seu mascote. */}
      <section className="border-t-2 border-black bg-brand-sky/30">
        <div className="container space-y-8 py-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Metodologia SuplementAI
            </h2>
            <p className="text-sm font-medium text-foreground/80 sm:text-base">
              Três critérios definem o que entra no catálogo e como os produtos
              são ordenados. Eles andam juntos — economizar dose sem perder
              qualidade.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {methodology.map((item) => (
              <Card
                key={item.title}
                className="h-full overflow-hidden rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#000]"
              >
                <CardContent className="flex h-full flex-col items-start gap-3 p-5">
                  <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-2 border-black bg-brand-cream shadow-[2px_2px_0_0_#000]">
                    <Image
                      src={item.mascote}
                      alt={item.alt}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <h3 className="text-base font-extrabold">{item.title}</h3>
                  <p className="text-sm text-foreground/70">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-start gap-4 rounded-2xl border-2 border-black bg-brand-yellow p-6 shadow-[4px_4px_0_0_#000] sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-base font-extrabold text-black">
                Pronto para descobrir qual dose custa menos?
              </p>
              <p className="text-sm font-medium text-black/70">
                O catálogo é atualizado com o menor preço encontrado por oferta.
              </p>
            </div>
            <Button
              asChild
              variant="default"
              size="lg"
              className="w-full sm:w-auto"
            >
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
