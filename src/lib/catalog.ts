/**
 * Camada de catálogo.
 *
 * Reúne duas responsabilidades:
 *
 * 1. Leitura dos dados (categorias, produtos e ofertas) no PostgreSQL via
 *    Prisma, com **fallback seguro** para o mock tipado caso o banco esteja
 *    temporariamente inacessível ou ainda não tenha sido populado.
 * 2. Regras puras de apresentação (melhor oferta, custo por dose, filtro e
 *    ordenação), para que nenhum componente recalcule essas regras.
 */

import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { calculateCostPerDose } from "@/lib/pricing";
import {
  categories as mockCategories,
  getProductBySlug as getMockProductBySlug,
  products as mockProducts,
} from "@/data/mock-products";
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

/* -------------------------------------------------------------------------- */
/* Leitura do banco (Prisma) com fallback para o mock                         */
/* -------------------------------------------------------------------------- */

type DbProduct = Prisma.ProductGetPayload<{
  include: { offers: true; category: true };
}>;

type DbOffer = DbProduct["offers"][number];

/** Converte uma linha de oferta do Prisma no contrato de domínio. */
function toDomainOffer(offer: DbOffer): Offer {
  return {
    id: offer.id,
    productId: offer.productId,
    store: offer.storeName as StoreName,
    url: offer.affiliateUrl,
    priceInCents: offer.priceInCents,
    inStock: offer.inStock,
    // A modelagem guarda apenas `updatedAt`; usamos a data da última
    // atualização como referência da coleta do preço.
    collectedAt: offer.updatedAt.toISOString().slice(0, 10),
  };
}

/** Converte uma linha de produto (com ofertas e categoria) no contrato de domínio. */
function toDomainProduct(product: DbProduct): Product {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    categorySlug: product.category.slug,
    description: product.description,
    imageUrl: product.imageUrl,
    totalServings: product.totalServings,
    servingSizeDesc: product.servingSizeDesc,
    badge: product.badge ?? undefined,
    rating: product.rating,
    reviewCount: product.reviewCount,
    offers: product.offers.map(toDomainOffer),
  };
}

/**
 * Substitui a categoria pré-treino pelos produtos reais coletados
 * (src/data/real-products.ts), com links de afiliado verdadeiros. As demais
 * categorias continuam vindo do banco/mock até a coleta real delas.
 */
function withRealPreWorkout(products: Product[]): Product[] {
  return [
    ...products.filter((product) => product.categorySlug !== "pre-treino"),
    ...realProducts,
  ];
}

/** Categorias do catálogo. Cai no mock se o banco estiver vazio/inacessível. */
export async function fetchCategories(): Promise<Category[]> {
  try {
    const rows = await prisma.category.findMany({ orderBy: { name: "asc" } });

    if (rows.length === 0) {
      return mockCategories;
    }

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      description: row.description,
    }));
  } catch (error) {
    console.error(
      "[catalog] Falha ao ler categorias do banco; usando mock.",
      error,
    );
    return mockCategories;
  }
}

/** Produtos ativos com suas ofertas. Cai no mock se o banco estiver vazio/inacessível. */
export async function fetchProducts(): Promise<Product[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { isActive: true },
      include: { offers: true, category: true },
      orderBy: { createdAt: "asc" },
    });

    if (rows.length === 0) {
      return withRealPreWorkout(mockProducts);
    }

    return withRealPreWorkout(rows.map(toDomainProduct));
  } catch (error) {
    console.error("[catalog] Falha ao ler produtos do banco; usando mock.", error);
    return withRealPreWorkout(mockProducts);
  }
}

/** Produtos com selo de curadoria (destaques da home). */
export async function fetchFeaturedProducts(): Promise<Product[]> {
  const all = await fetchProducts();
  return all.filter((product) => Boolean(product.badge));
}

/** Produto ativo por slug. Cai no mock se o banco estiver vazio/inacessível. */
export async function fetchProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const real = getRealProductBySlug(slug);
  if (real) {
    return real;
  }

  try {
    const row = await prisma.product.findFirst({
      where: { slug, isActive: true },
      include: { offers: true, category: true },
    });

    if (row) {
      return toDomainProduct(row);
    }
  } catch (error) {
    console.error(
      "[catalog] Falha ao ler produto do banco; usando mock.",
      error,
    );
    return getMockProductBySlug(slug);
  }

  // Banco acessível, mas produto não encontrado (ex.: seed ainda não rodou):
  // mantém a vitrine funcional com o catálogo de referência.
  return getMockProductBySlug(slug);
}

/** Categoria por slug. */
export async function fetchCategoryBySlug(
  slug: string,
): Promise<Category | undefined> {
  const all = await fetchCategories();
  return all.find((category) => category.slug === slug);
}
