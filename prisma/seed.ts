/**
 * Seed idempotente do catálogo SuplementAI.
 *
 * Popula as 4 categorias e os produtos (com suas ofertas) a partir do
 * catálogo de referência em src/data/mock-products.ts, substituindo a
 * categoria pré-treino pelos produtos reais de src/data/real-products.ts
 * (preços coletados e links de afiliado verdadeiros). Pode ser executado
 * quantas vezes for necessário: cada registro é criado/atualizado por uma
 * chave estável (slug para categoria/produto, id para oferta), sem duplicar.
 *
 * Uso: npx prisma db seed
 */

import { PrismaClient } from "@prisma/client";

import { categories, products } from "../src/data/mock-products";
import { realProducts } from "../src/data/real-products";

const catalogProducts = [
  ...products.filter((product) => product.categorySlug !== "pre-treino"),
  ...realProducts,
];

const prisma = new PrismaClient();

async function seedCategories(): Promise<void> {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, description: category.description },
      create: {
        slug: category.slug,
        name: category.name,
        description: category.description,
      },
    });
  }
}

async function seedProducts(): Promise<void> {
  for (const product of catalogProducts) {
    const category = await prisma.category.findUnique({
      where: { slug: product.categorySlug },
    });

    if (!category) {
      throw new Error(
        `Categoria "${product.categorySlug}" não encontrada para o produto "${product.slug}".`,
      );
    }

    const productData = {
      name: product.name,
      brand: product.brand,
      description: product.description,
      imageUrl: product.imageUrl,
      badge: product.badge ?? null,
      totalServings: product.totalServings,
      servingSizeDesc: product.servingSizeDesc,
      rating: product.rating,
      reviewCount: product.reviewCount,
      isActive: true,
      categoryId: category.id,
    };

    const savedProduct = await prisma.product.upsert({
      where: { slug: product.slug },
      update: productData,
      create: { slug: product.slug, ...productData },
    });

    for (const offer of product.offers) {
      const offerData = {
        storeName: offer.store,
        priceInCents: offer.priceInCents,
        affiliateUrl: offer.url,
        inStock: offer.inStock,
        productId: savedProduct.id,
      };

      await prisma.offer.upsert({
        where: { id: offer.id },
        update: offerData,
        create: { id: offer.id, ...offerData },
      });
    }
  }

  // Desativa pré-treinos de demonstração que saíram do cadastro real.
  const preWorkout = await prisma.category.findUnique({
    where: { slug: "pre-treino" },
  });
  if (preWorkout) {
    await prisma.product.updateMany({
      where: {
        categoryId: preWorkout.id,
        slug: { notIn: realProducts.map((product) => product.slug) },
      },
      data: { isActive: false },
    });
  }
}

async function main(): Promise<void> {
  await seedCategories();
  await seedProducts();

  const [categoryCount, productCount, offerCount] = await Promise.all([
    prisma.category.count(),
    prisma.product.count(),
    prisma.offer.count(),
  ]);

  console.log(
    `Seed concluído: ${categoryCount} categorias, ${productCount} produtos, ${offerCount} ofertas.`,
  );
}

main()
  .catch((error) => {
    console.error("Falha no seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
