// lib/strapi/queries/hero.ts
import { fetchAPI } from "../fetch-api";
import type { Hero } from "../types/hero";

export async function getHero(): Promise<Hero> {
  return fetchAPI<Hero>(
    "/hero",
    {
      populate: {
        backgroundImage: true,
        backgroundVideo: true,
        primaryCta: true,
        secondaryCta: true,
        heroStat: true,
      },
    },
    { next: { tags: ["hero"] } }
  );
}