"use client";

import { useContext } from "react";
import type { MotionValue } from "framer-motion";
import { CursorContext } from "@/components/cursor/CursorProvider";

export type CursorVariant = "default" | "hover" | "preview" | "text" | "linkHover";

export interface CursorContextValue {
  setVariant: (variant: CursorVariant) => void;
  setPreviewImage: (url: string | null) => void;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  cursorVelocity: MotionValue<number>;
}

export function useCursor(): CursorContextValue {
  const context = useContext(CursorContext);
  if (!context) throw new Error("useCursor must be used within CursorProvider");
  return context;
}