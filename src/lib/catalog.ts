/**
 * Consultas de catálogo sobre a coleção de produtos.
 *
 * Centraliza "melhor oferta", custo por dose por produto, filtros e
 * ordenação, para que nenhum componente recalcule essas regras.
 */

import { calculateCostPerDose } from "@/lib/pricing";
import type { Offer, Product, SortOption, StoreName } from "@/types/supplement";

const STORE_CTA_PREPOSITION: Record<StoreName, string> = {
  Shopee: "na",
  "Mercado Livre": "no",
  Amazon: "na",
};

/** Texto do CTA de saída, respeitando a preposição de cada loja. */
export function storeCtaLabel(store: StoreName): string {
  return `Ver menor preço ${STORE_CTA_PREPOSITION[store]} ${store}`;
}

/** Oferta de menor preço, priorizando itens em estoque. */
export function getBestOffer(product: Product): Offer | undefined {
  const inStock = product.offers.filter((offer) => offer.inStock);
  const pool = inStock.length > 0 ? inStock : product.offers;

  return pool.reduce<Offer | undefined>((best, offer) => {
    if (!best || offer.priceInCents < best.priceInCents) {
      return offer;
    }
    return best;
  }, undefined);
}

/** Preço total do produto, em centavos, considerando a melhor oferta. */
export function getBestPriceInCents(product: Product): number {
  return getBestOffer(product)?.priceInCents ?? 0;
}

/** Custo por dose do produto, em centavos, considerando a melhor oferta. */
export function getProductCostPerDose(product: Product): number {
  return calculateCostPerDose(
    getBestPriceInCents(product),
    product.totalServings,
  );
}

/** Ordena o catálogo conforme o critério escolhido. */
export function sortCatalog(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];

  switch (sort) {
    case "total-price":
      return sorted.sort(
        (a, b) => getBestPriceInCents(a) - getBestPriceInCents(b),
      );
    case "rating":
      return sorted.sort(
        (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
      );
    case "cost-per-dose":
    default:
      return sorted.sort(
        (a, b) => getProductCostPerDose(a) - getProductCostPerDose(b),
      );
  }
}

export interface CatalogFilters {
  categorySlug?: string;
  query?: string;
  sort?: SortOption;
}

/** Aplica filtro por categoria, busca textual e ordenação. */
export function filterCatalog(
  products: Product[],
  { categorySlug, query, sort = "cost-per-dose" }: CatalogFilters,
): Product[] {
  const term = (query ?? "").trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      !categorySlug || product.categorySlug === categorySlug;
    const matchesQuery =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term);

    return matchesCategory && matchesQuery;
  });

  return sortCatalog(filtered, sort);
}
