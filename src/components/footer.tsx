import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t-2 border-black bg-brand-cream">
      <div className="container space-y-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border-2 border-black bg-brand-yellow shadow-[2px_2px_0_0_#000]">
                <Image
                  src="/images/brand/logo-badge.png"
                  alt="SuplementAI"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <span className="text-sm font-extrabold tracking-tight">
                Suplement<span className="text-brand-pink">AI</span>
              </span>
            </div>
            <p className="max-w-sm text-sm text-foreground/70">
              Comparador de suplementos por custo por dose. Curadoria técnica
              para você pagar menos por cada dose, e não pelo pote.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <Link
              href="/produtos"
              className="font-bold text-foreground/70 transition-colors hover:text-foreground"
            >
              Catálogo
            </Link>
            <Link
              href="/blog"
              className="font-bold text-foreground/70 transition-colors hover:text-foreground"
            >
              Blog
            </Link>
            <Link
              href="/produtos?ordenar=cost-per-dose"
              className="font-bold text-foreground/70 transition-colors hover:text-foreground"
            >
              Menor custo por dose
            </Link>
          </nav>
        </div>

        <Separator className="bg-black" />

        <div className="rounded-2xl border-2 border-black bg-brand-yellow p-4 text-xs leading-relaxed text-black shadow-[3px_3px_0_0_#000]">
          <p className="font-extrabold uppercase tracking-wide">
            Aviso de afiliado
          </p>
          <p className="mt-1 font-medium">
            O SuplementAI participa de programas de afiliados da Shopee, do
            Mercado Livre e da Amazon. Podemos receber comissão pelas compras
            realizadas a partir dos nossos links, sem nenhum custo adicional
            para você. Os preços e a disponibilidade são definidos pelas lojas e
            podem mudar sem aviso.
          </p>
        </div>

        <div className="flex items-start gap-2 text-xs text-foreground/70">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Privacidade e LGPD: não coletamos dados pessoais identificáveis. Os
            cliques de saída são medidos de forma anônima e nenhum endereço IP é
            armazenado em texto puro — quando aplicável, usamos apenas hash
            SHA-256 com salt.
          </p>
        </div>

        <p className="text-xs text-foreground/60">
          © {new Date().getFullYear()} SuplementAI. Projeto de vitrine de
          afiliados. Não vendemos, não processamos pagamentos e não prestamos
          orientação nutricional ou médica.
        </p>
      </div>
    </footer>
  );
}
