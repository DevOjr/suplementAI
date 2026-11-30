import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { ExternalLink, Star } from "lucide-react";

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

/** Selo de curadoria -> variante visual (cores da paleta Simpsons Pop). */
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
      <Card className="relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-black bg-brand-cream shadow-[4px_4px_0_0_#000]">
        {/* Imagem — clicável para a ficha via link "esticado" do título. */}
        <div className="relative aspect-square w-full border-b-2 border-black bg-brand-cream">
          <Image
            src={product.imageUrl}
            alt={`${product.name} — ${product.brand}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-6"
          />
          {product.badge ? (
            <Badge
              variant={badgeVariant(product.badge)}
              className="absolute left-3 top-3"
            >
              {product.badge}
            </Badge>
          ) : null}
        </div>

        <CardContent className="flex flex-1 flex-col gap-4 p-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {product.brand}
            </p>
            <Link
              href={`/produtos/${product.slug}`}
              className="line-clamp-2 text-base font-bold leading-snug underline-offset-2 hover:underline after:absolute after:inset-0 after:content-['']"
            >
              {product.name}
            </Link>
          </div>

          {/* Destaque principal: custo por dose, acima do preço total do pote. */}
          <div className="rounded-2xl border-2 border-black bg-brand-yellow px-4 py-3 shadow-[4px_4px_0_0_#000]">
            <p className="text-[11px] font-bold uppercase tracking-wide text-black/70">
              Custo por dose
            </p>
            <p className="flex items-baseline gap-1 text-black">
              <span className="text-4xl font-extrabold leading-none tabular-nums">
                {formatBRL(costPerDose)}
              </span>
              <span className="text-sm font-bold">/ dose</span>
            </p>
            <p className="mt-1 text-xs font-semibold text-black/70">
              dose de {product.servingSizeDesc} · {product.totalServings} doses
            </p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Pote completo
              {bestOffer ? ` (${bestOffer.store})` : ""}
            </span>
            <span className="font-semibold tabular-nums text-muted-foreground">
              {formatBRL(bestOffer?.priceInCents ?? 0)}
            </span>
          </div>

          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-brand-yellow text-black" />
            <span className="font-semibold tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              ({product.reviewCount} avaliações)
            </span>
          </div>
        </CardContent>

        <CardFooter className="relative z-10 p-5 pt-0">
          {bestOffer ? (
            <Button
              asChild
              variant="dose"
              className="min-h-12 w-full text-base"
            >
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
            <Button variant="secondary" className="min-h-12 w-full" disabled>
              Sem oferta disponível
            </Button>
          )}
        </CardFooter>
      </Card>
    </PopIn>
  );
}
