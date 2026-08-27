// lib/strapi/types/navigation.ts
export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

export interface StrapiImage {
  id: number;
  url: string; // relative — prepend NEXT_PUBLIC_STRAPI_URL
  alternativeText: string | null;
  width: number;
  height: number;
  formats: {
    large?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    small?: StrapiImageFormat;
    thumbnail?: StrapiImageFormat;
  };
}

export interface NavMenuItem {
  id: number;
  label: string;
  url: string;
  openInNewTab: boolean;
}

export interface CtaButton {
  id: number;
  label: string;
  url: string;
  openInNewTab: boolean;
}

export interface NavigationBar {
  id: number;
  logoUrl: string;
  logo: StrapiImage;
  navMenu: NavMenuItem[];
  ctaBtn: CtaButton[];
}