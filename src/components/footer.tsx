import Link from "next/link";
import { Dumbbell, ShieldCheck } from "lucide-react";

import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container space-y-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Dumbbell className="h-4 w-4" />
              </span>
              <span className="text-sm font-extrabold tracking-tight">
                Suplement<span className="text-dose">AI</span>
              </span>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Comparador de suplementos por custo por dose. Curadoria técnica
              para você pagar menos por cada dose, e não pelo pote.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <Link
              href="/produtos"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Catálogo
            </Link>
            <Link
              href="/blog"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Blog
            </Link>
            <Link
              href="/produtos?ordenar=cost-per-dose"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Menor custo por dose
            </Link>
          </nav>
        </div>

        <Separator />

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <p className="font-semibold">Aviso de afiliado</p>
          <p>
            O SuplementAI participa de programas de afiliados da Shopee, do
            Mercado Livre e da Amazon. Podemos receber comissão pelas compras
            realizadas a partir dos nossos links, sem nenhum custo adicional
            para você. Os preços e a disponibilidade são definidos pelas lojas e
            podem mudar sem aviso.
          </p>
        </div>

        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Privacidade e LGPD: não coletamos dados pessoais identificáveis. Os
            cliques de saída são medidos de forma anônima e nenhum endereço IP é
            armazenado em texto puro — quando aplicável, usamos apenas hash
            SHA-256 com salt.
          </p>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} SuplementAI. Projeto de vitrine de
          afiliados. Não vendemos, não processamos pagamentos e não prestamos
          orientação nutricional ou médica.
        </p>
      </div>
    </footer>
  );
}
