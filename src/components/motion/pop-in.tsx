"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PopInProps {
  children: ReactNode;
  /** Posição do item na lista: escalona a entrada dos cards. */
  index?: number;
  className?: string;
}

/**
 * Wrapper de motion para o SuplementAI.
 *
 * É um Client Component, mas recebe o conteúdo renderizado no servidor via
 * `children` — então o HTML do card continua no SSR (bom para SEO e para o
 * primeiro paint). A animação é só uma camada de polimento por cima.
 *
 * - Entrada escalonada (fade + slide curto) conforme `index`.
 * - Feedback tátil sutil ao toque (`whileTap` em escala).
 * - Respeita `prefers-reduced-motion`.
 */
export function PopIn({ children, index = 0, className }: PopInProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.06, 0.42),
        ease: "easeOut",
      }}
      whileTap={{ scale: 0.985 }}
    >
      {children}
    </motion.div>
  );
}
