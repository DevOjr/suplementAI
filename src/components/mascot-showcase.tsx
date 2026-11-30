"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

interface Expert {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
  tip: string;
  /** Cor da aura suave do palco. */
  aura: string;
  /** Cor do chip de destaque. */
  chip: string;
}

const EXPERTS: Expert[] = [
  {
    id: "cientista",
    name: "Dr. Dose",
    role: "Custo por dose & pureza",
    image: "/images/brand/mascote-cientista.png",
    alt: "Mascote cientista do SuplementAI segurando um frasco",
    tip: "Dose é o que importa. Um pote de 300g e outro de 900g podem render o mesmo número de doses — o Dr. Dose normaliza o preço do pote pela dose e mostra o custo real de cada scoop.",
    aura: "from-[#FFD90F]/40",
    chip: "bg-[#FFD90F]/25 text-slate-950 border-[#FFD90F]",
  },
  {
    id: "ofertas",
    name: "Capitã Oferta",
    role: "Caça ao menor preço",
    image: "/images/brand/mascote-ofertas.png",
    alt: "Mascote caçadora de ofertas do SuplementAI",
    tip: "O mesmo produto raramente custa o mesmo em toda loja. A Capitã Oferta varre Shopee, Mercado Livre e Amazon e te leva direto para a oferta mais barata, sem intermediário.",
    aura: "from-[#70D1FE]/45",
    chip: "bg-[#70D1FE]/25 text-slate-900 border-[#70D1FE]",
  },
  {
    id: "coach",
    name: "Coach Real",
    role: "Curadoria sem enrolação",
    image: "/images/brand/mascote-coach.png",
    alt: "Mascote coach do SuplementAI",
    tip: "Sem promessa mágica e sem jargão de marketing. O Coach Real mostra a matemática aberta antes de você clicar — você compara o que dá para comparar e decide com dados na mão.",
    aura: "from-[#F14E95]/35",
    chip: "bg-[#F14E95]/10 text-[#c02b6d] border-[#F14E95]/40",
  },
];

export function MascotShowcase() {
  const [activeId, setActiveId] = useState(EXPERTS[0].id);
  const reduceMotion = useReducedMotion();
  const active = EXPERTS.find((expert) => expert.id === activeId) ?? EXPERTS[0];

  return (
    <section className="relative overflow-hidden border-t border-slate-200/70 bg-white">
      {/* Aura atmosférica suave ao fundo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#70D1FE]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#FFD90F]/30 blur-3xl"
      />

      <div className="container relative space-y-8 py-14">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Conheça os especialistas do SuplementAI
          </h2>
          <p className="text-sm font-medium text-slate-600 sm:text-base">
            Três personagens, três obsessões: economizar por dose, achar o menor
            preço e cortar o marketing. Toque em um deles para ver a dica.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          {/* Palco com o mascote em destaque. */}
          <div
            className={cn(
              "relative flex items-center justify-center overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b to-white p-6 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]",
              active.aura,
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute h-56 w-56 rounded-full bg-white/60 blur-2xl",
              )}
            />
            <motion.div
              key={active.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative"
            >
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -8, 0], rotate: [-1, 1, -1] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-44 w-44 sm:h-56 sm:w-56"
              >
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 640px) 176px, 224px"
                  className="mascot-blend object-contain"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Tabs + dica prática. */}
          <div className="space-y-4">
            <div
              role="tablist"
              aria-label="Especialistas do SuplementAI"
              className="flex flex-wrap gap-2"
            >
              {EXPERTS.map((expert) => {
                const isActive = expert.id === active.id;
                return (
                  <button
                    key={expert.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`expert-panel-${expert.id}`}
                    id={`expert-tab-${expert.id}`}
                    onClick={() => setActiveId(expert.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold uppercase tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      isActive
                        ? cn("shadow-sm", expert.chip)
                        : "border-slate-200/80 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-900",
                    )}
                  >
                    <span className="relative h-6 w-6 overflow-hidden rounded-full bg-slate-100">
                      <Image
                        src={expert.image}
                        alt=""
                        fill
                        sizes="24px"
                        className="mascot-blend object-contain"
                      />
                    </span>
                    {expert.name}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={active.id}
              id={`expert-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`expert-tab-${active.id}`}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)]"
            >
              <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
                {active.role}
              </p>
              <h3 className="mt-1 text-xl font-extrabold tracking-tight text-slate-950">
                {active.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{active.tip}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
