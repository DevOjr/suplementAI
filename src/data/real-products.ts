/**
 * Produtos reais do catálogo SuplementAI.
 *
 * Primeira leva (2026-12-13): 5 pré-treinos de 300g do Mercado Livre, com
 * preço e avaliação coletados do anúncio, foto do produto validada
 * (as URLs de imagem do mlstatic coletadas caíam no placeholder
 * img-not-available do Mercado Livre) e link real de afiliado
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
      "https://cdn.awsli.com.br/400x400/2931/2931095/produto/398809606/bope-300g-frutas-amarelas-geji48662t.jpg",
    images: ["https://cdn.awsli.com.br/400x400/2931/2931095/produto/398809606/bope-300g-frutas-amarelas-geji48662t.jpg"],
    media: [{ type: "image", src: "https://cdn.awsli.com.br/400x400/2931/2931095/produto/398809606/bope-300g-frutas-amarelas-geji48662t.jpg" }],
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
      "https://product-data.raiadrogasil.io/images/5442147.webp",
    images: ["https://product-data.raiadrogasil.io/images/5442147.webp"],
    media: [{ type: "image", src: "https://product-data.raiadrogasil.io/images/5442147.webp" }],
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
      "https://images.tcdn.com.br/img/img_prod/1382724/dk_evora_limao_300g_8223_1_893151084a61dfdb199c7371ea555149.jpg",
    images: ["https://images.tcdn.com.br/img/img_prod/1382724/dk_evora_limao_300g_8223_1_893151084a61dfdb199c7371ea555149.jpg"],
    media: [{ type: "image", src: "https://images.tcdn.com.br/img/img_prod/1382724/dk_evora_limao_300g_8223_1_893151084a61dfdb199c7371ea555149.jpg" }],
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
      "https://m.media-amazon.com/images/I/51fbGg8bO6L._AC_SL1080_.jpg",
    images: ["https://m.media-amazon.com/images/I/51fbGg8bO6L._AC_SL1080_.jpg"],
    media: [{ type: "image", src: "https://m.media-amazon.com/images/I/51fbGg8bO6L._AC_SL1080_.jpg" }],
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
      "https://cdn.dooca.store/66629/products/jzn6z3iran3cmcno6yb0fsn4fvwnysphdc3k_620x620+fill_ffffff.jpg?v=1682428927&webp=0",
    images: ["https://cdn.dooca.store/66629/products/jzn6z3iran3cmcno6yb0fsn4fvwnysphdc3k_620x620+fill_ffffff.jpg?v=1682428927&webp=0"],
    media: [{ type: "image", src: "https://cdn.dooca.store/66629/products/jzn6z3iran3cmcno6yb0fsn4fvwnysphdc3k_620x620+fill_ffffff.jpg?v=1682428927&webp=0" }],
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
