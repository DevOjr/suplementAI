"use client";

import dynamic from "next/dynamic";

import type { ProductStickyCtaProps } from "@/components/product-sticky-cta";

/**
 * Carrega o Sticky CTA apenas no cliente, com `ssr: false`.
 *
 * Precisa ser um Client Component para usar `next/dynamic` com `ssr: false`
 * (o App Router não permite isso em Server Components). A barra é um
 * aprimoramento progressivo: sem JS, o CTA principal da ficha continua lá.
 */
const ProductStickyCta = dynamic(() => import("@/components/product-sticky-cta"), {
  ssr: false,
  loading: () => null,
});

export function ProductStickyCtaLoader(props: ProductStickyCtaProps) {
  return <ProductStickyCta {...props} />;
}
