import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";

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
}

export function ProductCard({ product }: ProductCardProps) {
  const bestOffer = getBestOffer(product);
  const costPerDose = getProductCostPerDose(product);

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-square w-full bg-muted/40">
        <Image
          src={product.imageUrl}
          alt={`${product.name} — ${product.brand}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-6"
        />
        {product.badge ? (
          <Badge variant="warning" className="absolute left-3 top-3 shadow-sm">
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
            className="line-clamp-2 text-base font-bold leading-snug hover:underline"
          >
            {product.name}
          </Link>
        </div>

        {/* Destaque principal: custo por dose, acima do preço total do pote. */}
        <div className="rounded-lg bg-dose-soft px-4 py-3">
          <p className="text-xs font-bold uppercase tracking-wide text-dose">
            Custo por dose
          </p>
          <p className="flex items-baseline gap-1 text-dose">
            <span className="text-3xl font-extrabold tabular-nums">
              {formatBRL(costPerDose)}
            </span>
            <span className="text-sm font-bold">/ dose</span>
          </p>
          <p className="text-xs text-muted-foreground">
            dose de {product.servingSizeDesc} · {product.totalServings} doses
          </p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Preço total do pote</span>
          <span className="font-semibold tabular-nums">
            {formatBRL(bestOffer?.priceInCents ?? 0)}
          </span>
        </div>

        <div className="flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-semibold tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground">
            ({product.reviewCount} avaliações)
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        {bestOffer ? (
          <Button asChild variant="dose" className="w-full">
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
          <Button variant="secondary" className="w-full" disabled>
            Sem oferta disponível
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
