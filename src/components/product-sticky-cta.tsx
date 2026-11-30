"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export interface ProductStickyCtaProps {
  /** Id da melhor oferta — o CTA aponta para /api/out/[offerId]. */
  offerId: string;
  /** Texto curto do botão (ex.: "Ver na Shopee"). */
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
 * usuário. Carregada via `next/dynamic` com `ssr: false` (ver loader).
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
      className="pop-shadow-up fixed inset-x-0 bottom-0 z-40 border-t-2 border-black bg-brand-cream px-4 py-3 md:hidden"
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wide text-black/70">
            Menor custo por dose
          </p>
          <p className="flex items-baseline gap-1 text-black">
            <span className="text-2xl font-extrabold tabular-nums">
              {costPerDoseLabel}
            </span>
            <span className="text-xs font-bold">/ dose</span>
          </p>
          <p className="truncate text-[10px] text-black/70">
            dose de {servingSizeDesc}
          </p>
        </div>

        <a
          href={`/api/out/${offerId}`}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="pop-border pop-shadow-sm pop-press inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-yellow px-4 text-sm font-bold text-black"
        >
          <ExternalLink className="h-4 w-4" />
          {ctaLabel}
        </a>
      </div>
    </motion.div>
  );
}
