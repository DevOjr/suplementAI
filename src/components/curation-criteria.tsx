"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface Criterion {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const CRITERIA: Criterion[] = [
  {
    title: "Cálculo Real por Dose",
    description:
      "Normalizamos o peso líquido e o tamanho do dosador de cada embalagem para revelar quanto você realmente paga por dose.",
    image: "/images/brand/mascote-cientista.png",
    alt: "Ilustração de um cientista analisando um frasco de suplemento",
  },
  {
    title: "Monitoramento de Menor Preço",
    description:
      "Acompanhamos lojas oficiais na Shopee, Mercado Livre e Amazon para destacar apenas ofertas com histórico confiável.",
    image: "/images/brand/mascote-ofertas.png",
    alt: "Ilustração de uma especialista comparando ofertas entre lojas",
  },
  {
    title: "Pureza e Concentração",
    description:
      "Priorizamos fórmulas transparentes, sem subdosagem ou enchimentos desnecessários.",
    image: "/images/brand/mascote-coach.png",
    alt: "Ilustração de um especialista avaliando a pureza de um suplemento",
  },
];

export function CurationCriteria() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="container space-y-8 py-12">
      <div className="max-w-2xl space-y-2">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Critérios de Curadoria SuplementAI
        </h2>
        <p className="text-sm font-medium text-slate-600 sm:text-base">
          Três filtros técnicos definem o que entra no catálogo. Sem fórmula
          secreta, sem promessa vazia — só o que dá para comparar com números.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CRITERIA.map((criterion) => (
          <motion.article
            key={criterion.title}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="flex flex-col items-start gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-[0_18px_38px_-20px_rgba(15,23,42,0.18)]"
          >
            <div className="flex h-28 w-28 items-center justify-center">
              <Image
                src={criterion.image}
                alt={criterion.alt}
                width={112}
                height={112}
                sizes="112px"
                className="h-24 w-24 object-contain mix-blend-multiply contrast-[1.05] sm:h-28 sm:w-28"
              />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold tracking-tight text-slate-950">
                {criterion.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {criterion.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
