/**
 * Catálogo mock do MVP.
 *
 * ATENÇÃO: preços, avaliações e quantidade de avaliações são valores
 * sintéticos de demonstração, usados apenas para validar a interface.
 * Nenhum deles foi coletado de loja real. Substituir por coleta real
 * (Prisma + Supabase) na Fase 2 — ver docs/PROJECT_PLAN.md.
 *
 * As URLs de oferta são placeholders de busca nas lojas e não contêm
 * identificadores de afiliado.
 */

import type { Category, Offer, Product } from "@/types/supplement";

export const categories: Category[] = [
  {
    id: "cat-creatina",
    slug: "creatina",
    name: "Creatina",
    description:
      "Creatina monohidratada para força, potência e recuperação muscular.",
  },
  {
    id: "cat-whey-protein",
    slug: "whey-protein",
    name: "Whey Protein",
    description: "Proteína do soro do leite para recuperação e ganho de massa.",
  },
  {
    id: "cat-pre-treino",
    slug: "pre-treino",
    name: "Pré-Treino",
    description: "Fórmulas de energia e foco para treinos mais intensos.",
  },
  {
    id: "cat-omega-3",
    slug: "omega-3",
    name: "Ômega 3",
    description: "Ácidos graxos EPA e DHA para saúde geral e articulações.",
  },
];

export const products: Product[] = [
  {
    id: "creatina-dark-lab-300g",
    slug: "creatina-monohidratada-pura-300g-dark-lab",
    name: "Creatina Monohidratada Pura 300g",
    brand: "Dark Lab",
    categorySlug: "creatina",
    description:
      "Creatina monohidratada em pó, sem sabor e sem aditivos na fórmula. Pote de 300g com dose padrão de 3g por porção.",
    imageUrl: "/images/products/creatina-dark-lab.svg",
    totalServings: 100,
    servingSizeDesc: "3g",
    badge: "Melhor Custo-Benefício",
    rating: 4.8,
    reviewCount: 2140,
    offers: [
      {
        id: "creatina-dark-lab-300g-shopee",
        productId: "creatina-dark-lab-300g",
        store: "Shopee",
        url: "https://shopee.com.br/search?keyword=creatina%20dark%20lab%20300g",
        priceInCents: 5490,
        inStock: true,
        collectedAt: "2026-11-01",
      },
      {
        id: "creatina-dark-lab-300g-mercado-livre",
        productId: "creatina-dark-lab-300g",
        store: "Mercado Livre",
        url: "https://lista.mercadolivre.com.br/creatina-dark-lab-300g",
        priceInCents: 5990,
        inStock: true,
        collectedAt: "2026-11-01",
      },
      {
        id: "creatina-dark-lab-300g-amazon",
        productId: "creatina-dark-lab-300g",
        store: "Amazon",
        url: "https://www.amazon.com.br/s?k=creatina+dark+lab+300g",
        priceInCents: 6290,
        inStock: true,
        collectedAt: "2026-11-01",
      },
    ],
  },
  {
    id: "creatina-max-titanium-300g",
    slug: "creatina-monohidratada-100-pura-300g-max-titanium",
    name: "Creatina Monohidratada 100% Pura 300g",
    brand: "Max Titanium",
    categorySlug: "creatina",
    description:
      "Creatina monohidratada em pó, sem sabor e de dissolução rápida. Pote de 300g com dose padrão de 3g por porção.",
    imageUrl: "/images/products/creatina-max-titanium.svg",
    totalServings: 100,
    servingSizeDesc: "3g",
    badge: "Mais Vendido",
    rating: 4.7,
    reviewCount: 5310,
    offers: [
      {
        id: "creatina-max-titanium-300g-shopee",
        productId: "creatina-max-titanium-300g",
        store: "Shopee",
        url: "https://shopee.com.br/search?keyword=creatina%20max%20titanium%20300g",
        priceInCents: 7490,
        inStock: true,
        collectedAt: "2026-11-01",
      },
      {
        id: "creatina-max-titanium-300g-amazon",
        productId: "creatina-max-titanium-300g",
        store: "Amazon",
        url: "https://www.amazon.com.br/s?k=creatina+max+titanium+300g",
        priceInCents: 7990,
        inStock: true,
        collectedAt: "2026-11-01",
      },
    ],
  },
  {
    id: "whey-max-titanium-900g",
    slug: "100-whey-protein-concentrado-refil-900g-max-titanium",
    name: "100% Whey Protein Concentrado Refil 900g",
    brand: "Max Titanium",
    categorySlug: "whey-protein",
    description:
      "Whey protein concentrado em refil de 900g. Dose padrão de 30g por porção, indicada para o pós-treino.",
    imageUrl: "/images/products/whey-max-titanium.svg",
    totalServings: 30,
    servingSizeDesc: "30g",
    badge: "Favorito da Galera",
    rating: 4.6,
    reviewCount: 3875,
    offers: [
      {
        id: "whey-max-titanium-900g-shopee",
        productId: "whey-max-titanium-900g",
        store: "Shopee",
        url: "https://shopee.com.br/search?keyword=whey%20concentrado%20max%20titanium%20900g",
        priceInCents: 12990,
        inStock: true,
        collectedAt: "2026-11-01",
      },
      {
        id: "whey-max-titanium-900g-mercado-livre",
        productId: "whey-max-titanium-900g",
        store: "Mercado Livre",
        url: "https://lista.mercadolivre.com.br/whey-concentrado-max-titanium-900g",
        priceInCents: 13990,
        inStock: true,
        collectedAt: "2026-11-01",
      },
    ],
  },
  {
    id: "pre-treino-black-skull-300g",
    slug: "pre-treino-bope-300g-black-skull",
    name: "Pré-Treino B.O.P.E. 300g",
    brand: "Black Skull",
    categorySlug: "pre-treino",
    description:
      "Pré-treino em pó com sabor. Pote de 300g com dose padrão de 5g por porção.",
    imageUrl: "/images/products/pre-treino-black-skull.svg",
    totalServings: 60,
    servingSizeDesc: "5g",
    badge: "Alta Energia",
    rating: 4.5,
    reviewCount: 1260,
    offers: [
      {
        id: "pre-treino-black-skull-300g-shopee",
        productId: "pre-treino-black-skull-300g",
        store: "Shopee",
        url: "https://shopee.com.br/search?keyword=pre%20treino%20bope%20black%20skull",
        priceInCents: 6990,
        inStock: true,
        collectedAt: "2026-11-01",
      },
      {
        id: "pre-treino-black-skull-300g-amazon",
        productId: "pre-treino-black-skull-300g",
        store: "Amazon",
        url: "https://www.amazon.com.br/s?k=pre+treino+bope+black+skull",
        priceInCents: 7490,
        inStock: true,
        collectedAt: "2026-11-01",
      },
    ],
  },
  {
    id: "omega-3-vitafor-120caps",
    slug: "omega-3-epa-dha-1000mg-120-capsulas-vitafor",
    name: "Ômega 3 EPA DHA 1000mg (120 Cápsulas)",
    brand: "Vitafor",
    categorySlug: "omega-3",
    description:
      "Ômega 3 em cápsulas de 1000mg. Frasco com 120 cápsulas e dose padrão de 3 cápsulas por porção.",
    imageUrl: "/images/products/omega-3-vitafor.svg",
    totalServings: 40,
    servingSizeDesc: "3 cápsulas",
    badge: "Mais Puro",
    rating: 4.7,
    reviewCount: 940,
    offers: [
      {
        id: "omega-3-vitafor-120caps-shopee",
        productId: "omega-3-vitafor-120caps",
        store: "Shopee",
        url: "https://shopee.com.br/search?keyword=omega%203%20vitafor%201000mg",
        priceInCents: 7290,
        inStock: true,
        collectedAt: "2026-11-01",
      },
      {
        id: "omega-3-vitafor-120caps-mercado-livre",
        productId: "omega-3-vitafor-120caps",
        store: "Mercado Livre",
        url: "https://lista.mercadolivre.com.br/omega-3-vitafor-1000mg",
        priceInCents: 7590,
        inStock: true,
        collectedAt: "2026-11-01",
      },
    ],
  },
];

/** Busca um produto pelo slug da rota. */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/** Busca uma categoria pelo slug. */
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

/** Busca uma oferta pelo id usado em /api/out/[offerId]. */
export function findOfferById(offerId: string): Offer | undefined {
  for (const product of products) {
    const offer = product.offers.find((item) => item.id === offerId);
    if (offer) {
      return offer;
    }
  }
  return undefined;
}

/** Retorna os produtos marcados com selo de curadoria (destaques da home). */
export function getFeaturedProducts(): Product[] {
  return products.filter((product) => Boolean(product.badge));
}
