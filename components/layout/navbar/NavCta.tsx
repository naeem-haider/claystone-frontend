"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CtaButton } from "@/lib/strapi/types/navigation";

export default function NavCta({ buttons }: { buttons: CtaButton[] }) {
  const button = buttons[0];
  if (!button) return null;

  return (
    <Button
      size="lg"
      nativeButton={false}
      className="h-11 rounded-full border border-current/20 bg-foreground px-5 text-background transition-transform hover:-translate-y-0.5 hover:bg-foreground/90"
      render={
        <Link
          href={button.url}
          target={button.openInNewTab ? "_blank" : undefined}
          rel={button.openInNewTab ? "noreferrer" : undefined}
        />
      }
    >
      <span>{button.label}</span>
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </Button>
  );
}