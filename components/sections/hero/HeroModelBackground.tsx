"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, memo, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { MathUtils, type Group } from "three";
import { motion, useReducedMotion } from "framer-motion";
import { getStrapiMedia } from "@/lib/strapi/utils";
import type { StrapiImage } from "@/lib/strapi/types/common";

function StaticFallback({ image }: { image: StrapiImage | null }) {
  if (!image) return <div aria-hidden="true" className="absolute inset-0 bg-[#16211d]" />;

  return <Image src={getStrapiMedia(image.url)} alt={image.alternativeText ?? ""} fill priority quality={90} sizes="100vw" className="object-cover object-[58%_center] md:object-center" />;
}

const InteractiveModel = memo(function InteractiveModel({ modelUrl, onLoaded }: { modelUrl: string; onLoaded: () => void }) {
  const { scene } = useGLTF(modelUrl);
  const model = useRef<Group>(null);
  const idleRotation = useRef(0);
  const mouse = useRef({ clientX: 0, clientY: 0 });
  const loaded = useRef(false);
  const { camera } = useThree();

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.clientX = event.clientX;
      mouse.current.clientY = event.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    onLoaded();
  }, [onLoaded]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "l") return;
      console.log("camera position:", camera.position.toArray());
      console.log("model rotation:", model.current?.rotation.toArray());
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [camera]);

  useFrame((_state, delta) => {
    if (!model.current) return;
    idleRotation.current += delta * 0.018;
    const mouseX = (mouse.current.clientX / window.innerWidth) * 2 - 1;
    const mouseY = -(mouse.current.clientY / window.innerHeight) * 2 + 1;
    const targetY = mouseX * 0.3 + idleRotation.current;
    const targetX = mouseY * 0.15;
    const targetScale = 1 + Math.min(Math.hypot(mouseX, mouseY), 1) * 0.05;
    model.current.rotation.y = MathUtils.damp(model.current.rotation.y, targetY, 3.4, delta);
    model.current.rotation.x = MathUtils.damp(model.current.rotation.x, targetX, 3.4, delta);
    model.current.scale.x = MathUtils.damp(model.current.scale.x, targetScale, 3.4, delta);
    model.current.scale.y = MathUtils.damp(model.current.scale.y, targetScale, 3.4, delta);
    model.current.scale.z = MathUtils.damp(model.current.scale.z, targetScale, 3.4, delta);
  });

  // This hero asset is about 12.7 MB; use Draco/Meshopt and compressed textures in the asset pipeline if needed.
  return <group ref={model} scale={0.7}><Center><primitive object={scene} /></Center></group>;
});

class ModelErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError(): { hasError: boolean } { return { hasError: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.hasError ? null : this.props.children; }
}

function HeroModelBackgroundImpl({ modelUrl, fallbackImage }: { modelUrl: string | null; fallbackImage: StrapiImage | null }) {
  const reduceMotion = useReducedMotion();
  const [isTouchDevice] = useState(() => window.matchMedia("(pointer: coarse)").matches);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleModelLoaded = useCallback(() => setIsLoaded(true), []);
  const handleModelError = useCallback(() => setHasError(true), []);
  const showFallback = !modelUrl || isTouchDevice || reduceMotion === true || hasError;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#16211d]" aria-hidden="true">
      <StaticFallback image={fallbackImage} />
      {!showFallback && reduceMotion === false && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: isLoaded ? 1 : 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
          <ModelErrorBoundary onError={handleModelError}>
            <Canvas camera={{ position: [0, 0, 8], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.35} />
                <directionalLight position={[3, 4, 5]} intensity={2.8} />
                <Environment preset="studio" />
                <InteractiveModel modelUrl={modelUrl} onLoaded={handleModelLoaded} />
                {/* TEMP: remove after finding final camera values */}
                <OrbitControls />
              </Suspense>
            </Canvas>
          </ModelErrorBoundary>
        </motion.div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,14,0.14)_0%,rgba(9,17,14,0.88)_100%)]" />
    </div>
  );
}

export default dynamic(() => Promise.resolve(HeroModelBackgroundImpl), { ssr: false });