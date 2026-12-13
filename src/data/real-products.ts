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
    images: [
      "https://cdn.awsli.com.br/400x400/2931/2931095/produto/398809606/bope-300g-frutas-amarelas-geji48662t.jpg",
      "https://superofertas.promo/f/25497.jpg",
      "https://dmvfarma.vtexassets.com/arquivos/ids/299809/01564a59-49ca-49fe-9eb4-97f7b4f2848f.jpg?v=638974318168030000",
      "https://m.media-amazon.com/images/I/51twY89DAyL._SL500_.jpg",
      "https://www.giganticsuplementos.com.br/image/cache/catalog/produtos/pre-treino-b-o-p-e-black-skull-xtreme-energy-drink-300g/pre-treino-b-o-p-e-black-skull-xtreme-energy-drink-300g-frente-600x745.webp?1772125471",
      "https://static.netshoes.com.br/produtos/pre-treino-bope-300g-black-skull/56/G54-4899-456/G54-4899-456_zoom2.jpg?ts=1785230005&ims=544x",
    ],
    media: [
      { type: "image", src: "https://cdn.awsli.com.br/400x400/2931/2931095/produto/398809606/bope-300g-frutas-amarelas-geji48662t.jpg" },
      { type: "image", src: "https://superofertas.promo/f/25497.jpg" },
      { type: "image", src: "https://dmvfarma.vtexassets.com/arquivos/ids/299809/01564a59-49ca-49fe-9eb4-97f7b4f2848f.jpg?v=638974318168030000" },
      { type: "image", src: "https://m.media-amazon.com/images/I/51twY89DAyL._SL500_.jpg" },
      { type: "image", src: "https://www.giganticsuplementos.com.br/image/cache/catalog/produtos/pre-treino-b-o-p-e-black-skull-xtreme-energy-drink-300g/pre-treino-b-o-p-e-black-skull-xtreme-energy-drink-300g-frente-600x745.webp?1772125471" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/pre-treino-bope-300g-black-skull/56/G54-4899-456/G54-4899-456_zoom2.jpg?ts=1785230005&ims=544x" },
    ],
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
    images: [
      "https://product-data.raiadrogasil.io/images/5442147.webp",
      "https://dnanimal.com.br/wp-content/uploads/2024/06/limao.jpg",
      "https://cdn.awsli.com.br/600x450/2672/2672806/produto/399299567/324099f69d7b75d4118046cf5afcb47b-th037wut3z.jpg",
      "https://static.netshoes.com.br/produtos/pre-treino-bone-crusher-black-skull-300g/73/G54-7671-973/G54-7671-973_zoom1.jpg?ts=1696347180&ims=544x",
      "https://panvelprd.vteximg.com.br/arquivos/ids/196639",
      "https://static.netshoes.com.br/produtos/pre-treino-bone-crusher-black-skull-300g/73/G54-7671-973/G54-7671-973_zoom2.jpg?ts=1696347180&ims=544x",
    ],
    media: [
      { type: "image", src: "https://product-data.raiadrogasil.io/images/5442147.webp" },
      { type: "image", src: "https://dnanimal.com.br/wp-content/uploads/2024/06/limao.jpg" },
      { type: "image", src: "https://cdn.awsli.com.br/600x450/2672/2672806/produto/399299567/324099f69d7b75d4118046cf5afcb47b-th037wut3z.jpg" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/pre-treino-bone-crusher-black-skull-300g/73/G54-7671-973/G54-7671-973_zoom1.jpg?ts=1696347180&ims=544x" },
      { type: "image", src: "https://panvelprd.vteximg.com.br/arquivos/ids/196639" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/pre-treino-bone-crusher-black-skull-300g/73/G54-7671-973/G54-7671-973_zoom2.jpg?ts=1696347180&ims=544x" },
    ],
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
    images: [
      "https://images.tcdn.com.br/img/img_prod/1382724/dk_evora_limao_300g_8223_1_893151084a61dfdb199c7371ea555149.jpg",
      "https://http2.mlstatic.com/D_NQ_NP_654223-MLB81794305277_012025-O.jpg",
      "https://product-data.raiadrogasil.io/images/3945607.webp",
      "https://imgs.casasbahia.com.br/1566059852/1xg.jpg",
      "https://product-data.raiadrogasil.io/images/19690203.webp",
      "https://static.netshoes.com.br/produtos/evora-pw-insane-energy-300g-limao-integralmedica/73/MNH-0779-973/MNH-0779-973_zoom2.jpg?ts=1656945900&ims=544x",
    ],
    media: [
      { type: "image", src: "https://images.tcdn.com.br/img/img_prod/1382724/dk_evora_limao_300g_8223_1_893151084a61dfdb199c7371ea555149.jpg" },
      { type: "image", src: "https://http2.mlstatic.com/D_NQ_NP_654223-MLB81794305277_012025-O.jpg" },
      { type: "image", src: "https://product-data.raiadrogasil.io/images/3945607.webp" },
      { type: "image", src: "https://imgs.casasbahia.com.br/1566059852/1xg.jpg" },
      { type: "image", src: "https://product-data.raiadrogasil.io/images/19690203.webp" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/evora-pw-insane-energy-300g-limao-integralmedica/73/MNH-0779-973/MNH-0779-973_zoom2.jpg?ts=1656945900&ims=544x" },
    ],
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
    images: [
      "https://m.media-amazon.com/images/I/51fbGg8bO6L._AC_SL1080_.jpg",
      "https://static.netshoes.com.br/produtos/horus-max-titanium-300g-citrus/56/A05-3370-456/A05-3370-456_zoom1.jpg?ts=1686729974&ims=544x",
      "https://images-cdn.kyte.site/v0/b/kyte-7c484.appspot.com/o/n6vwI3bzBkeqcC4s3F75X43r9O53%2Fthumb_280_C074872D-1312-4D89-82AE-77F53716BF95.jpg?alt=media",
      "https://static.netshoes.com.br/produtos/horus-max-titanium-300g-citrus/56/A05-3370-456/A05-3370-456_zoom2.jpg?ts=1686729974&ims=544x",
    ],
    media: [
      { type: "image", src: "https://m.media-amazon.com/images/I/51fbGg8bO6L._AC_SL1080_.jpg" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/horus-max-titanium-300g-citrus/56/A05-3370-456/A05-3370-456_zoom1.jpg?ts=1686729974&ims=544x" },
      { type: "image", src: "https://images-cdn.kyte.site/v0/b/kyte-7c484.appspot.com/o/n6vwI3bzBkeqcC4s3F75X43r9O53%2Fthumb_280_C074872D-1312-4D89-82AE-77F53716BF95.jpg?alt=media" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/horus-max-titanium-300g-citrus/56/A05-3370-456/A05-3370-456_zoom2.jpg?ts=1686729974&ims=544x" },
    ],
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
    images: [
      "https://cdn.dooca.store/66629/products/jzn6z3iran3cmcno6yb0fsn4fvwnysphdc3k_620x620+fill_ffffff.jpg?v=1682428927&webp=0",
      "https://bodyburndistribuidora.com/__l5e/assets-v1/2a4c2db9-de7c-4802-8739-60d770b56213/adaptogen-0d75982c.jpg",
      "https://cdn.dooca.store/144780/products/panic-melancia-300g-fundo-branco-266asquipp_640x640+fill_ffffff.jpg?v=1703256754&webp=0",
      "https://acdn-us.mitiendanube.com/stores/007/079/645/products/95375_panic-pre-workout-melancia-300g-p57325_m1_638139744999644728-5bfbb6bb4ab1d482db17661785890432-1024-1024.webp",
      "https://machadosupermercados.agilecdn.com.br/171825.jpg?v=641-3480330536",
      "https://static.netshoes.com.br/produtos/pre-treino-panic-adaptogen-super-concentrado-300g-explosivo/41/C40-0445-A41/C40-0445-A41_zoom2.jpg?ts=1775822977&ims=1088x",
    ],
    media: [
      { type: "image", src: "https://cdn.dooca.store/66629/products/jzn6z3iran3cmcno6yb0fsn4fvwnysphdc3k_620x620+fill_ffffff.jpg?v=1682428927&webp=0" },
      { type: "image", src: "https://bodyburndistribuidora.com/__l5e/assets-v1/2a4c2db9-de7c-4802-8739-60d770b56213/adaptogen-0d75982c.jpg" },
      { type: "image", src: "https://cdn.dooca.store/144780/products/panic-melancia-300g-fundo-branco-266asquipp_640x640+fill_ffffff.jpg?v=1703256754&webp=0" },
      { type: "image", src: "https://acdn-us.mitiendanube.com/stores/007/079/645/products/95375_panic-pre-workout-melancia-300g-p57325_m1_638139744999644728-5bfbb6bb4ab1d482db17661785890432-1024-1024.webp" },
      { type: "image", src: "https://machadosupermercados.agilecdn.com.br/171825.jpg?v=641-3480330536" },
      { type: "image", src: "https://static.netshoes.com.br/produtos/pre-treino-panic-adaptogen-super-concentrado-300g-explosivo/41/C40-0445-A41/C40-0445-A41_zoom2.jpg?ts=1775822977&ims=1088x" },
    ],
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
