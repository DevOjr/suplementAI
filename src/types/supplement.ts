/**
 * Contratos de domínio do SuplementAI.
 *
 * Espelham a modelagem alvo do Prisma (Fase 2). Alterar aqui exige
 * alterar o schema em docs/ARCHITECTURE.md.
 */

/** Lojas parceiras do programa de afiliados. */
export type StoreName = "Shopee" | "Mercado Livre" | "Amazon";

/** Categoria curada do catálogo (ex.: Creatina, Whey Protein). */
export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}

/** Oferta de um produto em uma loja específica. */
export interface Offer {
  id: string;
  productId: string;
  store: StoreName;
  /** URL de destino na loja. Só é exposta ao usuário via /api/out/[offerId]. */
  url: string;
  /** Preço em centavos. Dinheiro nunca é armazenado como float. */
  priceInCents: number;
  inStock: boolean;
  /** Data da última coleta do preço (ISO 8601). */
  collectedAt: string;
}

/** Produto curado do catálogo. */
export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  description: string;
  imageUrl: string;
  /** Galeria completa coletada do anúncio; a primeira é a capa (imageUrl). */
  images?: string[];
  /** Mídia do vendedor na ordem da galeria, vídeos primeiro. */
  media?: ProductMedia[];
  /** Quantidade de doses contidas no pote. */
  totalServings: number;
  /** Descrição da dose usada no cálculo (ex.: "3g", "3 cápsulas"). */
  servingSizeDesc: string;
  /** Selo semântico de curadoria (ex.: "Melhor Custo-Benefício"). */
  badge?: string;
  rating: number;
  reviewCount: number;
  /** Ofertas do produto, ordenadas do menor para o maior preço. */
  offers: Offer[];
}

/** Item da galeria do produto: foto ou vídeo do vendedor. */
export interface ProductMedia {
  type: "image" | "video";
  src: string;
  /** Capa do vídeo, quando coletada. */
  poster?: string;
}

/** Critérios de ordenação do catálogo. */
export type SortOption = "cost-per-dose" | "total-price" | "rating";
