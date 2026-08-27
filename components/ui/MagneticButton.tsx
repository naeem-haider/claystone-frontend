"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/hooks/use-cursor";

export default function MagneticButton({ children, onClick, className }: { children: ReactNode; onClick?: () => void; className?: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { setVariant } = useCursor();
  const x = useSpring(useMotionValue(0), { damping: 18, stiffness: 220 });
  const y = useSpring(useMotionValue(0), { damping: 18, stiffness: 220 });
  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    const bounds = buttonRef.current?.getBoundingClientRect();
    if (!bounds) return;
    x.set(Math.max(-15, Math.min(15, (event.clientX - (bounds.left + bounds.width / 2)) * 0.2)));
    y.set(Math.max(-15, Math.min(15, (event.clientY - (bounds.top + bounds.height / 2)) * 0.2)));
  };
  const reset = () => { setVariant("default"); x.set(0); y.set(0); };
  return <motion.button ref={buttonRef} type="button" style={{ x, y }} onClick={onClick} onMouseEnter={() => setVariant("hover")} onMouseLeave={reset} onMouseMove={handleMove} className={className}>{children}</motion.button>;
}