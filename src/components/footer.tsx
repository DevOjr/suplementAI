import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="container space-y-6 py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                <Image
                  src="/images/brand/logo-badge.png"
                  alt="SuplementAI"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
              <span className="text-sm font-extrabold tracking-tight text-slate-950">
                Suplement
                <span className="bg-gradient-to-r from-[#F14E95] to-[#2F64D6] bg-clip-text text-transparent">
                  AI
                </span>
              </span>
            </div>
            <p className="max-w-sm text-sm text-slate-600">
              Comparador de suplementos por custo por dose. Curadoria técnica
              para você pagar menos por cada dose, e não pelo pote.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <Link
              href="/produtos"
              className="font-semibold text-slate-600 transition-colors hover:text-slate-950"
            >
              Catálogo
            </Link>
            <Link
              href="/blog"
              className="font-semibold text-slate-600 transition-colors hover:text-slate-950"
            >
              Blog
            </Link>
            <Link
              href="/produtos?ordenar=cost-per-dose"
              className="font-semibold text-slate-600 transition-colors hover:text-slate-950"
            >
              Menor custo por dose
            </Link>
          </nav>
        </div>

        <Separator />

        <div className="rounded-2xl border border-[#FFD90F]/60 bg-[#FFD90F]/15 p-4 text-xs leading-relaxed text-slate-800">
          <p className="font-extrabold uppercase tracking-wide text-slate-950">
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

        <div className="flex items-start gap-2 text-xs text-slate-500">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2F64D6]" />
          <p>
            Privacidade e LGPD: não coletamos dados pessoais identificáveis. Os
            cliques de saída são medidos de forma anônima e nenhum endereço IP é
            armazenado em texto puro — quando aplicável, usamos apenas hash
            SHA-256 com salt.
          </p>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} SuplementAI. Projeto de vitrine de
          afiliados. Não vendemos, não processamos pagamentos e não prestamos
          orientação nutricional ou médica.
        </p>
      </div>
    </footer>
  );
}
