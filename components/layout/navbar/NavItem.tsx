"use client";

import { motion } from "framer-motion";
import type { NavMenuItem } from "@/lib/strapi/types/navigation";
import Link3D from "@/components/ui/Link3D";

export default function NavItem({ item, isActive }: { item: NavMenuItem; isActive: boolean }) {
  return (
    <span className="group relative">
      <Link3D
        href={item.url}
        target={item.openInNewTab ? "_blank" : undefined}
        rel={item.openInNewTab ? "noreferrer" : undefined}
        className="relative inline-block px-3 py-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-current/70 transition-colors hover:text-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        aria-current={isActive ? "page" : undefined}
      >
        {item.label}
      </Link3D>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-3 -bottom-0.5 h-px origin-center bg-current"
        initial={false}
        animate={{ scaleX: isActive ? 1 : 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}