"use client";

import type { Hero } from "@/lib/strapi/types/hero";
import HeroImageBackground from "./HeroImageBackground";
import HeroModelBackground from "./HeroModelBackground";
import HeroVideoBackground from "./HeroVideoBackground";

export default function HeroBackground({ data }: { data: Hero }) {
  if (data.backgroundType === "video") {
    return <HeroVideoBackground video={data.backgroundVideo} />;
  }

  if (data.backgroundType === "model3d") {
    return <HeroModelBackground modelUrl={data.model3dUrl} fallbackImage={data.backgroundImage} />;
  }

  return <HeroImageBackground image={data.backgroundImage} />;
}