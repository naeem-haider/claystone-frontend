"use client";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { createContext, useEffect, useState, type ReactNode } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import type { CursorContextValue, CursorVariant } from "@/hooks/use-cursor";
import Cursor from "./Cursor";

const LinkHoverOrb = dynamic(() => import("../cursor-fx/LinkHoverOrb"), { ssr: false, loading: () => null });

export const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 300 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 300 });
  const cursorVelocity = useMotionValue(0);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const updateCapability = () => {
      const enabled = pointerQuery.matches && motionQuery.matches;
      setIsEnabled(enabled);
      if (!enabled) setIsIdle(false);
    };
    updateCapability();
    pointerQuery.addEventListener("change", updateCapability);
    motionQuery.addEventListener("change", updateCapability);
    return () => {
      pointerQuery.removeEventListener("change", updateCapability);
      motionQuery.removeEventListener("change", updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;
    let idleTimer = window.setTimeout(() => setIsIdle(true), 600);
    const move = (event: MouseEvent) => {
      const dx = event.clientX - mouseX.get();
      const dy = event.clientY - mouseY.get();
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      cursorVelocity.set(Math.min(1, Math.hypot(dx, dy) / 80));
      setIsIdle(false);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIsIdle(true), 600);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.clearTimeout(idleTimer);
    };
  }, [cursorVelocity, isEnabled, mouseX, mouseY]);

  return (
    <CursorContext.Provider value={{ setVariant, setPreviewImage, cursorX: springX, cursorY: springY, cursorVelocity }}>
      {children}
      {isEnabled && <Cursor x={springX} y={springY} variant={variant} previewImage={previewImage} isIdle={isIdle} />}
      {isEnabled && (
        <AnimatePresence>
          {variant === "linkHover" && <LinkHoverOrb key="link-hover-orb" />}
        </AnimatePresence>
      )}
    </CursorContext.Provider>
  );
}