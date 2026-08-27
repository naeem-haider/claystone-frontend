"use client";

import type { ReactNode } from "react";
import { useCursor } from "@/hooks/use-cursor";

export default function ProjectCardCursor({ imageUrl, children }: { imageUrl: string; children: ReactNode }) {
  const { setVariant, setPreviewImage } = useCursor();
  const clear = () => { setVariant("default"); setPreviewImage(null); };
  return <div onMouseEnter={() => { setPreviewImage(imageUrl); setVariant("preview"); }} onMouseLeave={clear}>{children}</div>;
}