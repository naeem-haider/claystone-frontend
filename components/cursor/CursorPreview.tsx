"use client";

import { motion } from "framer-motion";

export default function CursorPreview({ url }: { url: string }) {
  return <motion.img src={url} alt="" className="h-full w-full rounded-[inherit] object-cover shadow-2xl" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} />;
}