"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

function Jar() {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => { if (g.current) g.current.rotation.y += 0.003; });
  return (
    <group ref={g}>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 2.2, 48]} />
        <meshStandardMaterial color="#111111" roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[1.08, 1.08, 0.35, 48]} />
        <meshStandardMaterial color="#1f1f1f" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.2, 1.06]}>
        <planeGeometry args={[1.5, 1.1]} />
        <meshStandardMaterial color="#FFD90F" />
      </mesh>
      <Html position={[0, -0.2, 1.12]} center>
        <div style={{fontWeight:800,color:"#172554",textAlign:"center",fontSize:18,pointerEvents:"none"}}>
          CUSTO<br/>POR DOSE
        </div>
      </Html>
      {Array.from({length: 24}).map((_, i) => (
        <mesh key={i} position={[Math.cos(i)*1.9, Math.sin(i*2.3)*1.4, Math.sin(i)*1.2]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color={i % 3 ? "#F14E95" : "#2F64D6"} />
        </mesh>
      ))}
    </group>
  );
}
export default function BlackJarScene() {
  return (
    <div className="h-[420px] w-full touch-none" aria-label="Pote preto 3D manipulável: arraste para girar">
      <Canvas camera={{ position: [0, 0.6, 5.2], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 4]} intensity={2} />
        <Jar />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
      <p className="text-center text-xs text-slate-500">Arraste o pote para girar</p>
    </div>
  );
}
