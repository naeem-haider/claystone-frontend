"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useCursor } from "@/hooks/use-cursor";

interface DistortControls { distort: number; emissiveIntensity: number; }

function OrbMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { cursorX, cursorY, cursorVelocity } = useCursor();
  const { size } = useThree();

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.position.set(cursorX.get(), size.height - cursorY.get(), 0);
    meshRef.current.rotation.x = clock.elapsedTime * 0.35;
    meshRef.current.rotation.y = clock.elapsedTime * 0.5;
    const material = meshRef.current.material as unknown as DistortControls;
    material.distort = 0.22 + cursorVelocity.get() * 0.2;
    material.emissiveIntensity = 0.35 + cursorVelocity.get() * 0.35;
  });

  return (
    <Sphere ref={meshRef} args={[28, 16, 12]} scale={1}>
      <MeshDistortMaterial
        color="#14532d"
        distort={0.22}
        speed={1.8}
        roughness={0.28}
        metalness={0.2}
        emissive="#0b2e1a"
        emissiveIntensity={0.35}
      />
    </Sphere>
  );
}

export default function LinkHoverOrb() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[110]"
      initial={{ opacity: 0, scale: 0.65 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.65 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
    >
      <Canvas
        orthographic
        camera={{ left: 0, right: typeof window === "undefined" ? 1 : window.innerWidth, top: typeof window === "undefined" ? 1 : window.innerHeight, bottom: 0, near: -100, far: 100 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.8} />
        <OrbMesh />
      </Canvas>
    </motion.div>
  );
}