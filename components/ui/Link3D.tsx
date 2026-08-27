"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import Link, { type LinkProps } from "next/link";
import { useCursor } from "@/hooks/use-cursor";
import type { AnchorHTMLAttributes, CSSProperties } from "react";

type Link3DProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & Pick<LinkProps, "href"> & { children: string };

function LinkCharacter({ character, index, count, pointerX }: { character: string; index: number; count: number; pointerX: MotionValue<number> }) {
  const center = count === 1 ? 0.5 : index / (count - 1);
  const rotateY = useTransform(pointerX, [Math.max(0, center - 0.35), center, Math.min(1, center + 0.35)], [-10, 0, 10]);
  const rotateX = useTransform(pointerX, [Math.max(0, center - 0.35), center, Math.min(1, center + 0.35)], [5, -5, 5]);
  return <motion.span aria-hidden="true" style={{ display: "inline-block", rotateX, rotateY, transformStyle: "preserve-3d" }}>{character === " " ? "\u00a0" : character}</motion.span>;
}

export default function Link3D({ children, href, className, onMouseEnter, onMouseLeave, ...props }: Link3DProps) {
  const reduceMotion = useReducedMotion();
  const { setVariant } = useCursor();
  const pointerX = useMotionValue(0.5);
  const smoothPointerX = useSpring(pointerX, { stiffness: 260, damping: 24 });
  const characters = Array.from(children);

  if (reduceMotion) {
    return <Link href={href} className={className} {...props}>{children}</Link>;
  }

  return (
    <Link
      href={href}
      className={className}
      onMouseEnter={(event) => { setVariant("linkHover"); onMouseEnter?.(event); }}
      onMouseLeave={(event) => { pointerX.set(0.5); setVariant("default"); onMouseLeave?.(event); }}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)));
      }}
      style={{ perspective: 600 } as CSSProperties}
      {...props}
    >
      {characters.map((character, index) => {
        return <LinkCharacter key={`${character}-${index}`} character={character} index={index} count={characters.length} pointerX={smoothPointerX} />;
      })}
      <span className="sr-only">{children}</span>
    </Link>
  );
}