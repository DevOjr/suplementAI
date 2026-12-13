/**
 * Produtos reais do catálogo SuplementAI.
 *
 * Primeira leva (2026-12-13): 5 pré-treinos de 300g do Mercado Livre, com
 * preço, avaliação e foto coletados do anúncio e link real de afiliado
 * (meli.la, tag suplementai). Estes produtos substituem os pré-treinos de
 * demonstração do mock na vitrine; creatina e whey reais entram aqui quando
 * a coleta deles fechar.
 *
 * Regras:
 * - Preço sempre em centavos (`priceInCents`), nunca float.
 * - `collectedAt` é a data da coleta; reconferir preço/estoque na seleção
 *   diária antes de republicar.
 * - A saída para a loja continua só por /api/out/[offerId].
 */

import type { Offer, Product } from "@/types/supplement";

const COLLECTED_AT = "2026-12-13";

export const realProducts: Product[] = [
  {
    id: "pre-treino-bope-black-skull-300g",
    slug: "pre-treino-bope-300g-black-skull",
    name: "Pré-Treino B.O.P.E. 300g — Frutas Amarelas",
    brand: "Black Skull",
    categorySlug: "pre-treino",
    description:
      "Pré-treino em pó sabor frutas amarelas. Pote de 300g, dose de 5g e 130mg de cafeína por dose.",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_871423-MLB100058354623_122025-F.webp",
    totalServings: 60,
    servingSizeDesc: "5g",
    badge: "Menor custo por dose",
    rating: 4.8,
    reviewCount: 19912,
    offers: [
      {
        id: "pre-treino-bope-300g-black-skull-mercado-livre",
        productId: "pre-treino-bope-black-skull-300g",
        store: "Mercado Livre",
        url: "https://meli.la/1a62Bsq",
        priceInCents: 4590,
        inStock: true,
        collectedAt: COLLECTED_AT,
      },
    ],
  },
  {
    id: "pre-treino-bone-crusher-black-skull-300g",
    slug: "pre-treino-bone-crusher-300g-black-skull",
    name: "Pré-Treino Bone Crusher 300g — Limão",
    brand: "Black Skull",
    categorySlug: "pre-treino",
    description:
      "Pré-treino em pó sabor limão. Pote de 300g, dose de 5g e 140mg de cafeína por dose.",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_994155-MLB100057967615_122025-F.webp",
    totalServings: 60,
    servingSizeDesc: "5g",
    rating: 4.8,
    reviewCount: 1562,
    offers: [
      {
        id: "pre-treino-bone-crusher-300g-black-skull-mercado-livre",
        productId: "pre-treino-bone-crusher-black-skull-300g",
        store: "Mercado Livre",
        url: "https://meli.la/2teF8YZ",
        priceInCents: 4744,
        inStock: true,
        collectedAt: COLLECTED_AT,
      },
    ],
  },
  {
    id: "pre-treino-evora-darkness-300g",
    slug: "pre-treino-evora-300g-darkness",
    name: "Pré-Treino Évora 300g — Limão",
    brand: "Darkness",
    categorySlug: "pre-treino",
    description:
      "Pré-treino em pó sabor limão. Pote de 300g, dose de 5g e 200mg de cafeína por dose. Preço coletado no Pix.",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_605051-MLB100057970591_122025-F.webp",
    totalServings: 60,
    servingSizeDesc: "5g",
    rating: 4.9,
    reviewCount: 29256,
    offers: [
      {
        id: "pre-treino-evora-300g-darkness-mercado-livre",
        productId: "pre-treino-evora-darkness-300g",
        store: "Mercado Livre",
        url: "https://meli.la/2qiMVmV",
        priceInCents: 7002,
        inStock: true,
        collectedAt: COLLECTED_AT,
      },
    ],
  },
  {
    id: "pre-treino-horus-max-titanium-300g",
    slug: "pre-treino-horus-300g-max-titanium",
    name: "Pré-Treino Hórus 300g — Citrus",
    brand: "Max Titanium",
    categorySlug: "pre-treino",
    description:
      "Pré-treino em pó sabor citrus. Pote de 300g, dose de 8,4g e 150mg de cafeína por dose.",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_604651-MLB100059040789_122025-F.webp",
    totalServings: 36,
    servingSizeDesc: "8,4g",
    rating: 4.8,
    reviewCount: 3367,
    offers: [
      {
        id: "pre-treino-horus-300g-max-titanium-mercado-livre",
        productId: "pre-treino-horus-max-titanium-300g",
        store: "Mercado Livre",
        url: "https://meli.la/1MYbhK8",
        priceInCents: 7751,
        inStock: true,
        collectedAt: COLLECTED_AT,
      },
    ],
  },
  {
    id: "pre-treino-panic-adaptogen-300g",
    slug: "pre-treino-panic-300g-adaptogen",
    name: "Pré-Treino Panic 300g — Melancia",
    brand: "Adaptogen Science",
    categorySlug: "pre-treino",
    description:
      "Pré-treino concentrado em pó sabor melancia. Pote de 300g e dose de 10g.",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_962551-MLB100058370329_122025-F.webp",
    totalServings: 30,
    servingSizeDesc: "10g",
    rating: 4.8,
    reviewCount: 14570,
    offers: [
      {
        id: "pre-treino-panic-300g-adaptogen-mercado-livre",
        productId: "pre-treino-panic-adaptogen-300g",
        store: "Mercado Livre",
        url: "https://meli.la/1ftZwGu",
        priceInCents: 7436,
        inStock: true,
        collectedAt: COLLECTED_AT,
      },
    ],
  },
];

/** Produto real por slug, se existir. */
export function getRealProductBySlug(slug: string): Product | undefined {
  return realProducts.find((product) => product.slug === slug);
}

/** Oferta real por id estável, se existir. */
export function findRealOfferById(offerId: string): Offer | undefined {
  for (const product of realProducts) {
    const offer = product.offers.find((item) => item.id === offerId);
    if (offer) {
      return offer;
    }
  }
  return undefined;
}
