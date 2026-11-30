"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PresentationControls } from "@react-three/drei";
import type { Group } from "three";

/**
 * Palco 3D da Hero: um pote de suplemento estilizado com um dosador orbitando.
 *
 * Regras de performance mobile:
 * - carregado só no cliente via `next/dynamic({ ssr: false })`;
 * - `dpr` limitado a [1, 1.5] para não estourar GPUs de celular;
 * - apenas luzes diretas (sem HDR externo pela rede);
 * - geometrias leves e materiais simples — o R3F faz o `dispose` das
 *   geometrias/materiais ao desmontar o componente;
 * - `frameloop="demand"` quando o usuário prefere menos movimento.
 */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/** Dosador (scoop) em Rosa Donut, preso à órbita que gira ao redor do pote. */
function Scoop() {
  return (
    <group position={[2.05, 0.05, 0]} rotation={[0, 0, -0.24]}>
      <mesh>
        <cylinderGeometry args={[0.34, 0.24, 0.36, 32]} />
        <meshStandardMaterial color="#F14E95" roughness={0.3} metalness={0.08} />
      </mesh>
      <mesh position={[0.52, 0.32, 0]} rotation={[0, 0, -0.75]}>
        <cylinderGeometry args={[0.055, 0.055, 0.92, 20]} />
        <meshStandardMaterial color="#F14E95" roughness={0.3} metalness={0.08} />
      </mesh>
    </group>
  );
}

/** Pote: corpo amarelo, chanfros, faixa central branca e tampa Azul Royal. */
function SupplementJar({ animate }: { animate: boolean }) {
  const orbit = useRef<Group>(null);
  const jar = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!animate) return;

    if (orbit.current) {
      orbit.current.rotation.y += delta * 0.55;
    }
    if (jar.current) {
      jar.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
    }
  });

  return (
    <group>
      <group ref={jar}>
        {/* Corpo */}
        <mesh>
          <cylinderGeometry args={[1, 1, 1.9, 64]} />
          <meshStandardMaterial
            color="#FFD90F"
            roughness={0.28}
            metalness={0.06}
          />
        </mesh>

        {/* Chanfros superior e inferior */}
        <mesh position={[0, 0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.985, 0.05, 16, 64]} />
          <meshStandardMaterial color="#f5cd00" roughness={0.35} metalness={0.05} />
        </mesh>
        <mesh position={[0, -0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.985, 0.05, 16, 64]} />
          <meshStandardMaterial color="#f5cd00" roughness={0.35} metalness={0.05} />
        </mesh>

        {/* Faixa central elegante */}
        <mesh>
          <cylinderGeometry args={[1.008, 1.008, 0.42, 64, 1, true]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
        </mesh>

        {/* Tampa ergonômica */}
        <mesh position={[0, 1.12, 0]}>
          <cylinderGeometry args={[1.02, 1.02, 0.3, 64]} />
          <meshStandardMaterial
            color="#2F64D6"
            roughness={0.3}
            metalness={0.15}
          />
        </mesh>
        <mesh position={[0, 1.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.9, 0.05, 16, 64]} />
          <meshStandardMaterial
            color="#2F64D6"
            roughness={0.3}
            metalness={0.15}
          />
        </mesh>
      </group>

      {/* Órbita do dosador */}
      <group ref={orbit}>
        <Scoop />
      </group>
    </group>
  );
}

export default function HeroSupplementScene() {
  const reduceMotion = usePrefersReducedMotion();
  const animate = !reduceMotion;

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 0.7, 6.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.95} />
      <hemisphereLight args={["#FFFFFF", "#70D1FE", 0.5]} />
      <directionalLight position={[4, 6, 4]} intensity={1.7} color="#FFFFFF" />
      <directionalLight position={[-5, 2, -4]} intensity={0.55} color="#70D1FE" />
      <pointLight position={[0, -2.2, 3]} intensity={0.7} color="#F14E95" />

      <Suspense fallback={null}>
        <PresentationControls
          global
          enabled={animate}
          snap
          speed={1.2}
          polar={[-0.3, 0.35]}
          azimuth={[-0.7, 0.7]}
          damping={0.2}
          rotation={[0.08, 0.35, 0]}
        >
          <Float
            speed={animate ? 1.6 : 0}
            rotationIntensity={animate ? 0.32 : 0}
            floatIntensity={animate ? 0.9 : 0}
          >
            <SupplementJar animate={animate} />
          </Float>
        </PresentationControls>
      </Suspense>
    </Canvas>
  );
}
