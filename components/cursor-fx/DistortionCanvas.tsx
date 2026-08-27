"use client";
/* eslint-disable react-hooks/immutability -- Three.js uniforms are intentionally mutated in the render loop. */

// WebGL is considerably more expensive than the global particle layer; use this in only 1-2 high-impact spots per page, never broadly.
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import Image from "next/image";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec3 uPoints[8];
  uniform float uStrength;
  varying vec2 vUv;
  void main() {
    vec2 displacedUv = vUv;
    for (int i = 0; i < 8; i++) {
      vec2 delta = displacedUv - uPoints[i].xy;
      float distanceToPoint = length(delta);
      float influence = smoothstep(0.26, 0.0, distanceToPoint) * uPoints[i].z;
      displacedUv += normalize(delta + vec2(0.0001)) * influence * uStrength;
    }
    gl_FragColor = texture2D(uTexture, displacedUv);
  }
`;

function DistortedImage({ imageUrl, strength }: { imageUrl: string; strength: number }) {
  const texture = useLoader(THREE.TextureLoader, imageUrl);
  const pointsRef = useRef<THREE.Vector3[]>(Array.from({ length: 8 }, () => new THREE.Vector3(0.5, 0.5, 0)));
  const material = useMemo(() => new THREE.ShaderMaterial({ uniforms: { uTexture: { value: texture }, uPoints: { value: [] }, uStrength: { value: strength } }, vertexShader, fragmentShader }), [strength, texture]);
  const { viewport } = useThree();
  useEffect(() => { material.uniforms.uPoints.value = pointsRef.current; }, [material]);
  useFrame((_, delta) => {
    pointsRef.current.forEach((point) => { point.z = Math.max(0, point.z - delta * 1.8); });
  });
  return <mesh scale={[viewport.width, viewport.height, 1]} onPointerMove={(event) => { const points = pointsRef.current; points.slice(1).forEach((point, index) => point.copy(points[index])); const point = points[0]; point.x = event.uv?.x ?? 0.5; point.y = event.uv?.y ?? 0.5; point.z = 1; }}><planeGeometry args={[1, 1]} /><primitive object={material} attach="material" /></mesh>;
}

export default function DistortionCanvas({ imageUrl, strength = 0.15 }: { imageUrl: string; strength?: number }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(pointer.matches && motion.matches);
    update(); pointer.addEventListener("change", update); motion.addEventListener("change", update);
    return () => { pointer.removeEventListener("change", update); motion.removeEventListener("change", update); };
  }, []);
  return <div className="relative h-full w-full overflow-hidden"><Image src={imageUrl} alt="" fill sizes="100vw" className="object-cover" />{enabled && <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }} dpr={[1, 1.5]} className="absolute inset-0"><DistortedImage imageUrl={imageUrl} strength={strength} /></Canvas>}</div>;
}