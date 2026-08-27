"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { getStrapiMedia } from "@/lib/strapi/utils";
import type { StrapiImage } from "@/lib/strapi/types/common";

export default function HeroImageBackground({ image }: { image: StrapiImage | null }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 80, damping: 22 });
  const y = useSpring(pointerY, { stiffness: 80, damping: 22 });

  useEffect(() => {
    if (reduceMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 10);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 7);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [pointerX, pointerY, reduceMotion]);

  if (!image) {
    return <div aria-hidden="true" className="absolute inset-0 bg-[#16211d]" />;
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#16211d]" aria-hidden="true">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: reduceMotion ? 1 : undefined }}
        transition={{ duration: reduceMotion ? 0 : 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={reduceMotion ? undefined : { x, y }}
        className={reduceMotion ? "absolute inset-0" : "absolute -inset-3 animate-[hero-drift_18s_ease-in-out_infinite_alternate]"}
      >
        <Image
          src={getStrapiMedia(image.url)}
          alt={image.alternativeText ?? ""}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[58%_center] md:object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,14,0.1)_0%,rgba(9,17,14,0.2)_35%,rgba(9,17,14,0.88)_100%)]" />
    </div>
  );
}