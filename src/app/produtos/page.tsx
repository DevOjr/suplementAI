import type { Metadata } from "next";
import Image from "next/image";
import { SearchX } from "lucide-react";

import { CatalogControls } from "@/components/catalog-controls";
import { ProductCard } from "@/components/product-card";
import { Card, CardContent } from "@/components/ui/card";
import { fetchCategories, fetchProducts, filterCatalog } from "@/lib/catalog";
import type { SortOption } from "@/types/supplement";

// Revalida o catálogo a cada minuto: os preços vêm do banco e mudam.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Catálogo de suplementos",
  description:
    "Compare creatina, whey protein, pré-treino e ômega 3 por custo por dose, preço total e avaliação.",
};

interface CatalogPageProps {
  searchParams: Promise<{
    categoria?: string;
    q?: string;
    ordenar?: string;
  }>;
}

const SORT_VALUES: SortOption[] = ["cost-per-dose", "total-price", "rating"];

function parseSort(value?: string): SortOption {
  return SORT_VALUES.includes(value as SortOption)
    ? (value as SortOption)
    : "cost-per-dose";
}

export default async function ProdutosPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;

  const [categories, products] = await Promise.all([
    fetchCategories(),
    fetchProducts(),
  ]);

  const categoryParam = params.categoria ?? "";
  const category = categories.some((item) => item.slug === categoryParam)
    ? categoryParam
    : "";
  const query = params.q ?? "";
  const sort = parseSort(params.ordenar);

  const result = filterCatalog(products, {
    categorySlug: category,
    query,
    sort,
  });

  return (
    <div className="mx-auto w-full max-w-[390px] space-y-4 bg-[#f3f7ff] px-[14px] pb-28 pt-[14px] md:max-w-6xl"><div className="relative -mx-[14px] -mt-[14px]"><Image src="/images/produtos-topo.svg" alt="" width={390} height={120} className="h-[120px] w-[390px] object-cover"/></div><form action="/produtos" className="flex h-[42px] items-center gap-[8px] rounded-full border border-[#dce4f0] bg-white px-[14px] shadow-sm"><span className="text-[#1247d0]">⌕</span><input name="q" placeholder="Buscar suplemento, marca..." className="w-full bg-transparent text-[12px] outline-none placeholder:text-slate-400"/><button className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#ffd90f] text-[13px]">⌕</button></form>
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Produtos
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Todos os produtos são exibidos com o custo por dose calculado a partir
          do menor preço encontrado entre as lojas parceiras. Ordene por custo
          por dose para ver a comparação mais justa.
        </p>
      </header>

      <CatalogControls
        categories={categories}
        initialQuery={query}
        initialCategory={category}
        initialSort={sort}
      />

      <p className="text-sm text-muted-foreground">
        {result.length === 1
          ? "1 produto encontrado"
          : `${result.length} produtos encontrados`}
      </p>

      {result.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {result.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
            <SearchX className="h-8 w-8 text-muted-foreground" />
            <p className="text-base font-bold">Nenhum produto encontrado</p>
            <p className="max-w-md text-sm text-muted-foreground">
              Ajuste a busca ou selecione outra categoria. Se o produto que você
              procura ainda não está no catálogo, ele pode entrar na próxima
              curadoria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
