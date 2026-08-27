"use client";

import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Hero, HeroStat } from "@/lib/strapi/types/hero";
import HeroBackground from "./HeroBackground";

type HeroBlock = Hero["heading"][number];

function CountUpValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const reduceMotion = useReducedMotion();
  const target = match ? Number(match[1]) : null;
  const suffix = match?.[2] ?? "";
  const [current, setCurrent] = useState(reduceMotion || target === null ? target : 0);

  useEffect(() => {
    if (target === null || reduceMotion) return;

    let frame = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / 1100, 1);
      setCurrent(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, target]);

  return <>{target === null || reduceMotion ? value : `${current ?? 0}${suffix}`}</>;
}

function StatItem({ stat }: { stat: HeroStat }) {
  return (
    <div className="border-l border-white/25 pl-4 first:border-l-0 first:pl-0">
      <div className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl"><CountUpValue value={stat.value} /></div>
      <div className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-white/60">{stat.label}</div>
    </div>
  );
}

export default function HeroClient({ data }: { data: Hero }) {
  const reduceMotion = useReducedMotion();
  const entrance = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-[#16211d] text-white">
      <HeroBackground data={data} />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-360 items-end px-6 pb-28 pt-32 md:px-10 md:pb-32 lg:px-14">
        <div className="max-w-4xl">
          <motion.p {...entrance(0)} className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#00B40A]">{data.eyebrow}</motion.p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] md:text-7xl lg:text-[clamp(4.5rem,8vw,8rem)]">
            {data.heading.map((block: HeroBlock, index: number) => (
              <motion.span key={index} {...entrance(0.1 + index * 0.09)} className="block">
                <BlocksRenderer
                  content={[block]}
                  modifiers={{ bold: ({ children }) => <span className="text-[#00B40A]">{children}</span> }}
                />
              </motion.span>
            ))}
          </h1>
          <motion.div {...entrance(0.42)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={data.primaryCta.url} className="inline-flex min-h-12 items-center justify-center bg-[#00B40A] px-6 text-sm font-semibold text-[#16211d] transition-transform hover:-translate-y-1">{data.primaryCta.label}</a>
            <a href={data.secondaryCta.url} className="inline-flex min-h-12 items-center justify-center border border-white/45 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10">{data.secondaryCta.label}</a>
          </motion.div>
          <motion.div {...entrance(0.55)} className="mt-16 flex flex-wrap gap-x-8 gap-y-5">
            {data.heroStat.map((stat) => <StatItem key={stat.id} stat={stat} />)}
          </motion.div>
        </div>
      </div>
      <motion.div {...entrance(0.75)} className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-center">
        <span className="whitespace-nowrap text-[0.65rem] uppercase tracking-[0.22em] text-white/65">{data.scrollIndicatorText}</span>
        <span className={`mx-auto mt-3 block h-8 w-px bg-white/60 ${reduceMotion ? "" : "animate-[scroll-cue_1.8s_ease-in-out_infinite]"}`} />
      </motion.div>
    </section>
  );
}