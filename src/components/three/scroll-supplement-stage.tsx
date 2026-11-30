"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

export interface ScrollStageComparison {
  name: string;
  costPerDose: string;
  scale: number;
}

interface ScrollSupplementStageProps {
  comparison: [ScrollStageComparison, ScrollStageComparison];
}

const PROFESSIONAL_NOTICE =
  "Visualização ilustrativa. A escala ajuda a explicar a comparação; consulte os valores reais exibidos no catálogo.";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function Jar({
  stage,
  position,
  scale = 1,
  comparative = false,
  reducedMotion,
}: {
  stage: number;
  position: [number, number, number];
  scale?: number;
  comparative?: boolean;
  reducedMotion: boolean;
}) {
  const root = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const scoop = useRef<Group>(null);
  const particles = useRef<Group>(null);

  useFrame((state, delta) => {
    const jar = root.current;
    if (!jar) return;

    const shown = !comparative || stage >= 2;
    const targetScale = shown ? scale : 0.001;
    const targetX = position[0];
    const targetZ = position[2];
    const targetY = comparative ? position[1] : position[1];
    const blend = reducedMotion ? 1 : 1 - Math.exp(-delta * 5);

    jar.position.x += (targetX - jar.position.x) * blend;
    jar.position.y += (targetY - jar.position.y) * blend;
    jar.position.z += (targetZ - jar.position.z) * blend;
    jar.scale.setScalar(
      jar.scale.x + (targetScale - jar.scale.x) * blend,
    );

    if (!reducedMotion) {
      jar.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
      if (particles.current) {
        particles.current.rotation.y += delta * 0.18;
      }
    }

    if (lid.current) {
      const openY = stage >= 1 && !comparative ? 1.95 : 1.13;
      lid.current.position.y += (openY - lid.current.position.y) * blend;
    }

    if (scoop.current) {
      const visible = stage >= 1 && !comparative;
      const target = visible ? 1 : 0.001;
      scoop.current.scale.setScalar(
        scoop.current.scale.x + (target - scoop.current.scale.x) * blend,
      );
      const orbit = reducedMotion ? 0 : state.clock.elapsedTime * 0.55;
      scoop.current.position.x = visible ? 1.18 + Math.cos(orbit) * 0.12 : 0.15;
      scoop.current.position.y = visible ? 0.25 + Math.sin(orbit) * 0.18 : -0.7;
      scoop.current.rotation.z = visible ? -0.22 + Math.sin(orbit) * 0.08 : 0;
    }
  });

  return (
    <group ref={root} position={position} scale={0.001}>
      <mesh>
        <cylinderGeometry args={[0.78, 0.82, 1.72, 48]} />
        <meshStandardMaterial color="#FFD90F" roughness={0.34} metalness={0.04} />
      </mesh>

      <mesh position={[0, 0.87, 0]}>
        <torusGeometry args={[0.78, 0.045, 10, 48]} />
        <meshStandardMaterial color="#eac600" roughness={0.42} />
      </mesh>

      <mesh>
        <cylinderGeometry args={[0.79, 0.79, 0.42, 48, 1, true]} />
        <meshStandardMaterial
          color="#FFFFFF"
          roughness={0.52}
          side={2}
        />
      </mesh>

      <mesh position={[0, 0, 0.405]}>
        <planeGeometry args={[1.05, 0.22]} />
        <meshBasicMaterial color="#0F172A" />
      </mesh>

      <group ref={lid} position={[0, 1.13, 0]}>
        <mesh>
          <cylinderGeometry args={[0.82, 0.82, 0.28, 48]} />
          <meshStandardMaterial color="#2F64D6" roughness={0.32} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.7, 0.75, 0.08, 48]} />
          <meshStandardMaterial color="#2455be" roughness={0.36} />
        </mesh>
      </group>

      {!comparative && (
        <>
          <group ref={particles}>
            {[
              [-1.13, 0.7, 0.15],
              [1.12, 0.66, -0.12],
              [-1.03, -0.58, -0.2],
              [1.08, -0.46, 0.16],
              [0.02, 1.65, -0.15],
            ].map(([x, y, z], index) => (
              <mesh key={index} position={[x, y, z]}>
                <sphereGeometry args={[0.055 + (index % 2) * 0.018, 12, 12]} />
                <meshStandardMaterial
                  color={index % 2 ? "#70D1FE" : "#FFFFFF"}
                  emissive={index % 2 ? "#70D1FE" : "#FFFFFF"}
                  emissiveIntensity={0.22}
                  roughness={0.3}
                />
              </mesh>
            ))}
          </group>

          <group ref={scoop} position={[0.15, -0.7, 0.15]} scale={0.001}>
            <mesh>
              <cylinderGeometry args={[0.23, 0.18, 0.25, 24]} />
              <meshStandardMaterial color="#F14E95" roughness={0.36} />
            </mesh>
            <mesh position={[0.34, 0.17, 0]} rotation={[0, 0, -0.72]}>
              <cylinderGeometry args={[0.035, 0.035, 0.62, 12]} />
              <meshStandardMaterial color="#F14E95" roughness={0.36} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}

function StageScene({
  stage,
  comparison,
  reducedMotion,
}: {
  stage: number;
  comparison: ScrollSupplementStageProps["comparison"];
  reducedMotion: boolean;
}) {
  const cameraRig = useRef<Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const targetZ = stage >= 2 ? 7.4 : stage >= 1 ? 5.2 : 6.2;
    state.camera.position.z +=
      (targetZ - state.camera.position.z) * (1 - Math.exp(-delta * 3));
    state.camera.position.x +=
      ((stage >= 2 ? 0 : 0.08) - state.camera.position.x) *
      (1 - Math.exp(-delta * 3));
    if (cameraRig.current) {
      cameraRig.current.rotation.y += delta * (stage >= 1 ? 0.06 : 0.025);
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <hemisphereLight args={["#FFFFFF", "#70D1FE", 0.45]} />
      <directionalLight position={[4, 6, 5]} intensity={1.45} />
      <directionalLight position={[-4, 3, -4]} color="#70D1FE" intensity={0.55} />
      <pointLight position={[1.5, -1, 3]} color="#F14E95" intensity={0.45} />
      <group ref={cameraRig}>
        <Jar
          stage={stage}
          position={stage >= 2 ? [-0.95, 0, 0] : [0, 0, 0]}
          scale={stage >= 2 ? comparison[0].scale : 1}
          reducedMotion={reducedMotion}
        />
        <Jar
          stage={stage}
          position={[0.98, 0, -0.1]}
          scale={comparison[1].scale}
          comparative
          reducedMotion={reducedMotion}
        />
      </group>
    </>
  );
}

const STEPS = [
  {
    title: "1. Fórmula & Pureza",
    description:
      "Começamos pelo rótulo: composição, transparência e concentração. Ingredientes e quantidades precisam estar claros para uma comparação justa.",
  },
  {
    title: "2. Engenharia da Dose",
    description:
      "A porção recomendada muda de embalagem para embalagem. Normalizamos o conteúdo e o número de doses para comparar o custo real de cada uso.",
  },
  {
    title: "3. Economia Comparada",
    description:
      "Com a dose como referência, fica mais simples comparar opções. Os valores abaixo vêm do catálogo atual; a ilustração é apenas explicativa.",
  },
];

export default function ScrollSupplementStage({
  comparison,
}: ScrollSupplementStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stagePanelRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const stagePanel = stagePanelRef.current;
    if (!section || !stagePanel) return;

    const sceneObserver = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0 },
    );
    sceneObserver.observe(stagePanel);

    const stepObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const nextStage = Number(
            (visible.target as HTMLElement).dataset.scrollStep,
          );
          if (Number.isInteger(nextStage)) setStage(nextStage);
        }
      },
      { rootMargin: "-20% 0px -35% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    section.querySelectorAll<HTMLElement>("[data-scroll-step]").forEach((step) => {
      stepObserver.observe(step);
    });

    return () => {
      sceneObserver.disconnect();
      stepObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="container space-y-8 py-14 sm:py-20"
      aria-labelledby="scroll-stage-title"
    >
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F64D6]">
          Como comparar suplementos
        </p>
        <h2
          id="scroll-stage-title"
          className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
        >
          Da fórmula ao custo por dose
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          Acompanhe os critérios que transformam informações do rótulo em uma
          comparação objetiva.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div ref={stagePanelRef} className="lg:sticky lg:top-24 lg:h-fit">
          <div className="relative h-72 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.08)] sm:h-[25rem]">
            {/* Unmounting outside the viewport lets R3F dispose scene resources. */}
            {inView ? (
              <Canvas
                dpr={[1, 1.5]}
                frameloop={reducedMotion ? "demand" : "always"}
                camera={{ position: [0, 0.2, 6.2], fov: 38 }}
                gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
                aria-hidden="true"
              >
                <Suspense fallback={null}>
                  <StageScene
                    stage={stage}
                    comparison={comparison}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              </Canvas>
            ) : (
              <div
                className="absolute inset-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <div className="relative h-40 w-28 rounded-[2rem] bg-[#FFD90F] shadow-[0_18px_36px_-20px_rgba(47,100,214,0.45)]">
                  <div className="absolute inset-x-0 top-0 h-7 rounded-t-[2rem] bg-[#2F64D6]" />
                  <div className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-white" />
                </div>
              </div>
            )}

            {stage >= 2 && (
              <div className="pointer-events-none absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 text-center text-[11px] font-semibold text-slate-700 sm:inset-x-6 sm:bottom-5 sm:text-xs">
                {comparison.map((product, index) => (
                  <div
                    key={`${product.name}-${index}`}
                    className="min-w-0 rounded-2xl bg-white/90 px-2 py-2 backdrop-blur"
                  >
                    <span className="block truncate">{product.name}</span>
                    <span className="mt-0.5 block tabular-nums text-slate-950">
                      {product.costPerDose} / dose
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
            {PROFESSIONAL_NOTICE}
          </p>
        </div>

        <div className="space-y-6">
          {STEPS.map((item, index) => (
            <article
              key={item.title}
              data-scroll-step={index}
              className="flex min-h-56 scroll-mt-32 flex-col justify-center rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:min-h-64 sm:p-8"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#2F64D6]">
                Etapa {index + 1} de 3
              </p>
              <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.description}
              </p>
              {index === 2 && (
                <p className="mt-4 text-xs font-medium text-slate-500">
                  Menor custo por dose:{" "}
                  <span className="tabular-nums font-bold text-slate-900">
                    {comparison[0].costPerDose}
                  </span>{" "}
                  vs.{" "}
                  <span className="tabular-nums font-bold text-slate-900">
                    {comparison[1].costPerDose}
                  </span>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
