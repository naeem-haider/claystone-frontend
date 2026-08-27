// lib/strapi/types/hero.ts
import type { StrapiImage } from "./common";
import type { BlocksContent } from "@strapi/blocks-react-renderer";

export interface CtaLink {
  id: number;
  label: string;
  url: string;
}

export interface HeroStat {
  id: number;
  value: string;
  label: string;
}

export type HeroBackgroundType = "image" | "video" | "model3d";

export interface Hero {
  id: number;
  eyebrow: string;
  heading: BlocksContent;
  backgroundType: HeroBackgroundType;
  model3dUrl: string | null;
  backgroundImage: StrapiImage | null;
  backgroundVideo: StrapiImage | null; // Strapi types video media the same shape as image
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  heroStat: HeroStat[];
  scrollIndicatorText: string;
}