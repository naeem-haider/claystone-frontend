"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

function PlaceholderCube() {
  const cube = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    if (!cube.current) return;
    cube.current.rotation.x += delta * 0.25;
    cube.current.rotation.y += delta * 0.4;
  });

  return (
    <mesh ref={cube}>
      <boxGeometry args={[2.2, 2.2, 2.2]} />
      <meshStandardMaterial color="#b7d36b" roughness={0.3} metalness={0.15} />
    </mesh>
  );
}

export default function HeroModelCanvas({ modelUrl }: { modelUrl: string }) {
  return (
    <Canvas data-model-url={modelUrl} camera={{ position: [0, 0, 1], fov: 42 }} dpr={[1, 2]}>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 4, 5]} intensity={1} />
      <PlaceholderCube />
    </Canvas>
  );
}