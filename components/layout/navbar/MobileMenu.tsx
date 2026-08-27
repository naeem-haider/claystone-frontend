"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NavigationBar } from "@/lib/strapi/types/navigation";

type MobileMenuProps = {
  data: NavigationBar;
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
};

export default function MobileMenu({ data, isOpen, onClose, pathname }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-20 flex min-h-screen flex-col bg-[#20231f] px-6 pb-7 pt-28 text-[#f1eee7] md:px-10"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute right-6 top-5 size-11 rounded-full border border-white/20 text-xs uppercase tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:right-10"
          >
            Close
          </button>
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {data.navMenu?.map((item, index) => {
              const isActive = pathname === item.url || (item.url !== "/" && pathname.startsWith(`${item.url}/`));
              return (
                <motion.div
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.06, duration: reduceMotion ? 0 : 0.35 }}
                >
                  <Link
                    href={item.url}
                    target={item.openInNewTab ? "_blank" : undefined}
                    rel={item.openInNewTab ? "noreferrer" : undefined}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={`font-display text-[clamp(2.5rem,9vw,5.5rem)] leading-[0.95] tracking-[-0.05em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${isActive ? "text-[#d8a36b]" : "text-[#f1eee7]"}`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>
          <div className="mt-auto border-t border-white/15 pt-5">
            {data.ctaBtn?.[0] && (
              <Link
                href={data.ctaBtn[0].url}
                target={data.ctaBtn[0].openInNewTab ? "_blank" : undefined}
                rel={data.ctaBtn[0].openInNewTab ? "noreferrer" : undefined}
                onClick={onClose}
                className="flex items-center justify-between text-sm uppercase tracking-[0.16em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {data.ctaBtn[0].label}
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}