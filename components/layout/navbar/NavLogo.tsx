import Image from "next/image";
import Link from "next/link";
import type { NavigationBar } from "@/lib/strapi/types/navigation";
import { getStrapiMedia } from "@/lib/utils";

export default function NavLogo({ data }: { data: NavigationBar }) {
  const logo = data.logo;
  const label = logo?.alternativeText || "Claystone";

  return (
    <Link
      href={data.logoUrl}
      aria-label={label}
      className="relative z-10 flex h-20 max-w-60 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      {logo ? (
        <Image
          src={getStrapiMedia(logo.url)}
          alt={label}
          width={logo.width || 160}
          height={logo.height || 48}
          className="h-auto max-h-9 w-auto object-contain"
          priority
        />
      ) : (
        <span className="font-display text-xl font-semibold tracking-[-0.04em]">Claystone</span>
      )}
    </Link>
  );
}