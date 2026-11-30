"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface ProductStickyCtaProps {
  /** Id da melhor oferta — o CTA aponta para /api/out/[offerId]. */
  offerId: string;
  /** Texto curto do botão (ex.: "Ver menor preço"). */
  ctaLabel: string;
  /** Custo por dose já formatado (ex.: "R$ 0,55"). */
  costPerDoseLabel: string;
  /** Descrição da porção (ex.: "3g"). */
  servingSizeDesc: string;
}

/**
 * Barra fixa inferior (mobile) da ficha do produto.
 *
 * Reforça o custo por dose e mantém o CTA de conversão sempre no polegar do
 * usuário. Acabamento em *glassmorphism* limpo. Carregada via `next/dynamic`
 * com `ssr: false` (ver loader).
 */
export default function ProductStickyCta({
  offerId,
  ctaLabel,
  costPerDoseLabel,
  servingSizeDesc,
}: ProductStickyCtaProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? undefined : { y: 96 }}
      animate={reduceMotion ? undefined : { y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/90 px-4 py-3 shadow-[0_-10px_30px_-15px_rgba(15,23,42,0.18)] backdrop-blur-md md:hidden"
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
            Menor custo por dose
          </p>
          <p className="flex items-baseline gap-1 text-slate-950">
            <span className="text-2xl font-extrabold tabular-nums">
              {costPerDoseLabel}
            </span>
            <span className="text-xs font-bold text-slate-600">/ dose</span>
          </p>
          <p className="truncate text-[10px] text-slate-500">
            dose de {servingSizeDesc}
          </p>
        </div>

        <a
          href={`/api/out/${offerId}`}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#2F64D6] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(47,100,214,0.9)] transition-all duration-200 hover:bg-[#2857bb]"
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
    </motion.div>
  );
}
