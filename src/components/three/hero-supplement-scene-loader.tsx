"use client";

import dynamic from "next/dynamic";

/**
 * Fallback estático e leve: aparece por milissegundos enquanto o bundle do
 * Canvas é baixado. Nada de WebGL aqui — só CSS, para não travar o FCP.
 */
function HeroSceneFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-44 w-32 animate-pulse rounded-[2.5rem] bg-gradient-to-b from-[#FFD90F] to-[#f5cd00] shadow-[0_28px_60px_-24px_rgba(47,100,214,0.5)]">
        <div className="absolute inset-x-0 top-0 h-7 rounded-t-[2.5rem] bg-[#2F64D6]" />
        <div className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-white/80" />
      </div>
    </div>
  );
}

const HeroSupplementScene = dynamic(
  () => import("@/components/three/hero-supplement-scene"),
  {
    ssr: false,
    loading: () => <HeroSceneFallback />,
  },
);

export function HeroSupplementSceneLoader() {
  return <HeroSupplementScene />;
}
