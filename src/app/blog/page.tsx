import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guias e análises baseadas em laudos para você comparar suplementos pelo que realmente importa: o custo por dose.",
};

export default function BlogPage() {
  return (
    <div className="container space-y-8 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Blog
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Conteúdo técnico sobre suplementação, leitura de rótulos e comparação
          de custo por dose.
        </p>
      </header>

      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FFD90F] bg-[#FFD90F]/25 text-slate-950 shadow-sm">
            <BookOpen className="h-6 w-6" />
          </span>
          <p className="text-lg font-bold">
            Em breve: Guias e análises baseadas em laudos
          </p>
          <p className="max-w-md text-sm text-muted-foreground">
            Estamos preparando os primeiros conteúdos. Enquanto isso, o catálogo
            já mostra o custo por dose de cada produto comparado.
          </p>
          <Button asChild variant="dose">
            <Link href="/produtos">
              Ir para o catálogo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
