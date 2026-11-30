import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight, Star } from "lucide-react";

import { PopIn } from "@/components/motion/pop-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  getBestOffer,
  getProductCostPerDose,
  storeCtaLabel,
} from "@/lib/catalog";
import { formatBRL } from "@/lib/pricing";
import type { Product } from "@/types/supplement";

interface ProductCardProps {
  product: Product;
  /** Posição na grade: escalona a animação de entrada. */
  index?: number;
}

type BadgeVariant = ComponentProps<typeof Badge>["variant"];

/** Selo de curadoria -> variante visual (paleta SuplementAI em tons suaves). */
const BADGE_VARIANTS: Record<string, BadgeVariant> = {
  "Melhor Custo-Benefício": "best",
  "Mais Vendido": "sold",
  "Mais Puro": "pure",
  "Alta Energia": "energy",
  "Favorito da Galera": "fav",
};

function badgeVariant(badge?: string): BadgeVariant {
  if (!badge) {
    return "warning";
  }
  return BADGE_VARIANTS[badge] ?? "warning";
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const bestOffer = getBestOffer(product);
  const costPerDose = getProductCostPerDose(product);

  return (
    <PopIn index={index} className="h-full">
      <Card className="group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-18px_rgba(15,23,42,0.18)]">
        {/* Imagem — clicável para a ficha via link "esticado" do título. */}
        <div className="relative aspect-square w-full bg-gradient-to-b from-slate-50 to-white">
          <Image
            src={product.imageUrl}
            alt={`${product.name} — ${product.brand}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
          />
          {product.badge ? (
            <Badge
              variant={badgeVariant(product.badge)}
              className="absolute left-4 top-4"
            >
              {product.badge}
            </Badge>
          ) : null}
        </div>

        <CardContent className="flex flex-1 flex-col gap-4 pt-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {product.brand}
            </p>
            <Link
              href={`/produtos/${product.slug}`}
              className="line-clamp-2 text-base font-bold leading-snug text-slate-950 underline-offset-2 hover:underline after:absolute after:inset-0 after:content-['']"
            >
              {product.name}
            </Link>
          </div>

          {/* Protagonista: custo por dose, acima do preço total do pote. */}
          <div className="rounded-2xl border border-[#FFD90F] bg-[#FFD90F]/25 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
              Custo por dose
            </p>
            <p className="flex items-baseline gap-1 text-slate-950">
              <span className="text-4xl font-extrabold leading-none tabular-nums">
                {formatBRL(costPerDose)}
              </span>
              <span className="text-sm font-bold text-slate-700">/ dose</span>
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              dose de {product.servingSizeDesc} · {product.totalServings} doses
            </p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">
              Pote completo
              {bestOffer ? ` (${bestOffer.store})` : ""}
            </span>
            <span className="font-semibold tabular-nums text-slate-500">
              {formatBRL(bestOffer?.priceInCents ?? 0)}
            </span>
          </div>

          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-[#FFD90F] text-[#e0b900]" />
            <span className="font-semibold tabular-nums text-slate-950">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-slate-500">
              ({product.reviewCount} avaliações)
            </span>
          </div>
        </CardContent>

        <CardFooter className="relative z-10 p-6 pt-0">
          {bestOffer ? (
            <Button asChild className="group/cta min-h-11 w-full">
              <a
                href={`/api/out/${bestOffer.id}`}
                target="_blank"
                rel="nofollow sponsored noopener"
              >
                {storeCtaLabel(bestOffer.store)}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
              </a>
            </Button>
          ) : (
            <Button variant="secondary" className="min-h-11 w-full" disabled>
              Sem oferta disponível
            </Button>
          )}
        </CardFooter>
      </Card>
    </PopIn>
  );
}
