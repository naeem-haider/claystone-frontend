"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { NavigationBar } from "@/lib/strapi/types/navigation";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import MobileMenu from "./MobileMenu";
import NavCta from "./NavCta";
import NavItem from "./NavItem";
import NavLogo from "./NavLogo";

export default function NavbarClient({ data }: { data: NavigationBar }) {
  const pathname = usePathname();
  const { isScrolled, isHidden } = useScrollDirection();
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: isHidden && !isOpen ? -120 : 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`bg-black fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${isScrolled || isOpen ? "border-b border-black/10 bg-[#f4f1ea]/85 text-[#20231f] shadow-sm backdrop-blur-md" : "bg-black text-white"}`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center px-6 md:px-10 lg:px-14">
        <NavLogo data={data} />
        <nav aria-label="Primary navigation" className="ml-auto hidden items-center gap-1 lg:flex">
          {data.navMenu?.map((item) => {
            const isActive = pathname === item.url || (item.url !== "/" && pathname.startsWith(`${item.url}/`));
            return <NavItem key={item.id} item={item} isActive={isActive} />;
          })}
        </nav>
        <div className="ml-6 hidden lg:block"><NavCta buttons={data.ctaBtn || []} /></div>
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="relative z-30 ml-auto flex size-11 items-center justify-center rounded-full border border-current/20 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span className="sr-only">{isOpen ? "Close" : "Menu"}</span>
          <span className="relative block h-3.5 w-4">
            <motion.span className="absolute left-0 top-0 block h-px w-4 bg-current" animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} />
            <motion.span className="absolute left-0 bottom-0 block h-px w-4 bg-current" animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} />
          </span>
        </button>
      </div>
      <MobileMenu data={data} isOpen={isOpen} onClose={() => setIsOpen(false)} pathname={pathname} />
    </motion.header>
  );
}