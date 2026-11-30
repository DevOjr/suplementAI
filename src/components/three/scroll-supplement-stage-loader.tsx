"use client";

import dynamic from "next/dynamic";
import type { ScrollStageComparison } from "./scroll-supplement-stage";

function ScrollStageFallback({
  comparison,
}: {
  comparison: [ScrollStageComparison, ScrollStageComparison];
}) {
  return (
    <section className="container space-y-8 py-14 sm:py-20">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F64D6]">
          Como comparar suplementos
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Da fórmula ao custo por dose
        </h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div
          className="flex h-72 items-center justify-center rounded-3xl border border-slate-200/80 bg-white sm:h-[25rem]"
          aria-hidden="true"
        >
          <div className="relative h-40 w-28 rounded-[2rem] bg-[#FFD90F]">
            <div className="absolute inset-x-0 top-0 h-7 rounded-t-[2rem] bg-[#2F64D6]" />
            <div className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-white" />
          </div>
        </div>
        <div className="space-y-4">
          {[
            "Fórmula & Pureza",
            "Engenharia da Dose",
            "Economia Comparada",
          ].map((title, index) => (
            <article
              key={title}
              className="min-h-36 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <h3 className="font-extrabold text-slate-950">
                {index + 1}. {title}
              </h3>
              {index === 2 && (
                <p className="mt-2 text-sm text-slate-600">
                  {comparison[0].costPerDose} vs. {comparison[1].costPerDose}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const ScrollSupplementStage = dynamic(
  () => import("./scroll-supplement-stage"),
  {
    ssr: false,
    loading: () => (
      <ScrollStageFallback
        comparison={[
          { name: "Produto", costPerDose: "—", scale: 1 },
          { name: "Comparação", costPerDose: "—", scale: 1 },
        ]}
      />
    ),
  },
);

export function ScrollSupplementStageLoader({
  comparison,
}: {
  comparison: [ScrollStageComparison, ScrollStageComparison];
}) {
  return <ScrollSupplementStage comparison={comparison} />;
}
