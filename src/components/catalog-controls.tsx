"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Category, SortOption } from "@/types/supplement";

const ALL_CATEGORIES = "todas";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "cost-per-dose", label: "Menor Custo por Dose" },
  { value: "total-price", label: "Menor Preço Total" },
  { value: "rating", label: "Melhor Avaliação" },
];

interface CatalogControlsProps {
  categories: Category[];
  initialQuery: string;
  initialCategory: string;
  initialSort: SortOption;
}

export function CatalogControls({
  categories,
  initialQuery,
  initialCategory,
  initialSort,
}: CatalogControlsProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    initialCategory || ALL_CATEGORIES,
  );
  const [sort, setSort] = useState<SortOption>(initialSort);

  function buildHref(next: {
    query?: string;
    category?: string;
    sort?: SortOption;
  }): string {
    const params = new URLSearchParams();
    const nextQuery = (next.query ?? query).trim();
    const nextCategory = next.category ?? category;
    const nextSort = next.sort ?? sort;

    if (nextQuery) params.set("q", nextQuery);
    if (nextCategory && nextCategory !== ALL_CATEGORIES) {
      params.set("categoria", nextCategory);
    }
    if (nextSort !== "cost-per-dose") params.set("ordenar", nextSort);

    const search = params.toString();
    return search ? `/produtos?${search}` : "/produtos";
  }

  function navigate(next: {
    query?: string;
    category?: string;
    sort?: SortOption;
  }) {
    router.replace(buildHref(next), { scroll: false });
  }

  const hasFilters =
    query.trim().length > 0 ||
    (category !== ALL_CATEGORIES && category.length > 0) ||
    sort !== "cost-per-dose";

  return (
    <div className="space-y-4">
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          navigate({ query });
        }}
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por produto ou marca"
            aria-label="Buscar por produto ou marca"
            className="pl-9"
          />
        </div>
        <Button type="submit" variant="outline" className="shrink-0">
          Buscar
        </Button>
      </form>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Categoria
          </label>
          <Select
            value={category}
            onValueChange={(value) => {
              setCategory(value);
              navigate({ category: value });
            }}
          >
            <SelectTrigger aria-label="Filtrar por categoria">
              <SelectValue placeholder="Todas as categorias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_CATEGORIES}>
                Todas as categorias
              </SelectItem>
              {categories.map((item) => (
                <SelectItem key={item.slug} value={item.slug}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Ordenar por
          </label>
          <Select
            value={sort}
            onValueChange={(value) => {
              const next = value as SortOption;
              setSort(next);
              navigate({ sort: next });
            }}
          >
            <SelectTrigger aria-label="Ordenar catálogo">
              <SelectValue placeholder="Menor Custo por Dose" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {hasFilters ? (
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => {
            setQuery("");
            setCategory(ALL_CATEGORIES);
            setSort("cost-per-dose");
            router.replace("/produtos", { scroll: false });
          }}
        >
          <X className="h-4 w-4" />
          Limpar filtros
        </Button>
      ) : null}
    </div>
  );
}
