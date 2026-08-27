"use client";

import { getStrapiMedia } from "@/lib/strapi/utils";
import type { StrapiImage } from "@/lib/strapi/types/common";

export default function HeroVideoBackground({ video }: { video: StrapiImage | null }) {
  if (!video) return <div aria-hidden="true" className="absolute inset-0 bg-[#16211d]" />;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#16211d]" aria-hidden="true">
      <video className="size-full object-cover" autoPlay muted loop playsInline poster={video.url ? getStrapiMedia(video.url) : undefined}>
        <source src={getStrapiMedia(video.url)} />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,14,0.16)_0%,rgba(9,17,14,0.86)_100%)]" />
    </div>
  );
}