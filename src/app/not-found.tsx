import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <SearchX className="h-6 w-6" />
      </span>
      <h1 className="text-2xl font-extrabold tracking-tight">
        Página não encontrada
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        O endereço acessado não existe ou o produto saiu do catálogo.
      </p>
      <Button asChild variant="dose">
        <Link href="/produtos">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao catálogo
        </Link>
      </Button>
    </div>
  );
}
