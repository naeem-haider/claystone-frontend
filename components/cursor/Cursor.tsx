"use client";

import { motion, type MotionValue } from "framer-motion";
import type { CursorVariant } from "@/hooks/use-cursor";
import CursorPreview from "./CursorPreview";

export default function Cursor({ x, y, variant, previewImage, isIdle }: { x: MotionValue<number>; y: MotionValue<number>; variant: CursorVariant; previewImage: string | null; isIdle: boolean }) {
  const isPreview = variant === "preview" && previewImage;
  const isText = variant === "text";
  const isLinkHover = variant === "linkHover";
  const ringScale = variant === "hover" ? 1.25 : 1;
  const scale = isIdle && !isPreview && !isText && !isLinkHover ? [ringScale, ringScale * 1.15, ringScale] : ringScale;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center mix-blend-difference md:flex"
      style={{ x, y }}
      initial={false}
      animate={{ opacity: isLinkHover ? 0 : 1, width: isPreview ? 240 : isText ? 76 : 36, height: isPreview ? 160 : isText ? 40 : 36, borderRadius: isPreview ? 16 : isText ? 999 : "50%", scale, borderWidth: isPreview || isText ? 0 : 1, borderColor: "#f4f1ea", backgroundColor: "transparent" }}
      transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.6, ...(isIdle && !isPreview && !isText && !isLinkHover ? { scale: { duration: 1.8, ease: "easeInOut", repeat: Infinity } } : {}) }}
    >
      {isPreview ? <CursorPreview url={previewImage} /> : isText ? <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#20231f]">View</span> : <span className="size-1.5 rounded-full bg-[#f4f1ea]" />}
    </motion.div>
  );
}