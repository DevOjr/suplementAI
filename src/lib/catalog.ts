/**
 * Camada de catálogo.
 *
 * Reúne duas responsabilidades:
 *
 * 1. Leitura dos produtos reais aprovados (src/data/real-products.ts).
 *    Produto de demonstração não entra na vitrine.
 * 2. Regras puras de apresentação (melhor oferta, custo por dose, filtro e
 *    ordenação), para que nenhum componente recalcule essas regras.
 */

import { calculateCostPerDose } from "@/lib/pricing";
import { categories as mockCategories } from "@/data/mock-products";
import {
  getRealProductBySlug,
  realProducts,
} from "@/data/real-products";
import type {
  Category,
  Offer,
  Product,
  SortOption,
  StoreName,
} from "@/types/supplement";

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

/**
 * Catálogo público: somente produtos reais aprovados, com link de afiliado
 * verdadeiro (src/data/real-products.ts). Produto de demonstração (mock)
 * não entra na vitrine; creatina e whey só aparecem quando a coleta real
 * deles for aprovada e cadastrada.
 */

/** Categorias com produto real aprovado no catálogo. */
export async function fetchCategories(): Promise<Category[]> {
  const activeSlugs = new Set(realProducts.map((p) => p.categorySlug));
  return mockCategories.filter((category) => activeSlugs.has(category.slug));
}

/** Produtos reais aprovados, com suas ofertas. */
export async function fetchProducts(): Promise<Product[]> {
  return realProducts;
}

/** Produtos com selo de curadoria (destaques da home). */
export async function fetchFeaturedProducts(): Promise<Product[]> {
  const all = await fetchProducts();
  return all.filter((product) => Boolean(product.badge));
}

/** Produto real aprovado por slug; mock não é servido. */
export async function fetchProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  return getRealProductBySlug(slug);
}

/** Categoria por slug. */
export async function fetchCategoryBySlug(
  slug: string,
): Promise<Category | undefined> {
  const all = await fetchCategories();
  return all.find((category) => category.slug === slug);
}
