// lib/strapi/queries/navigation.ts
import { fetchAPI } from "../fetch-api";
import type { NavigationBar } from "../types/navigation";

export async function getNavigationBar(): Promise<NavigationBar> {
  const entries = await fetchAPI<NavigationBar[]>(
    "/menus", // collection types are plural in the URL
    {
      populate: {
        logo: true,
        navMenu: true,
        ctaBtn: true,
      },
    },
    { next: { tags: ["navigation"] } }
  );
  return entries[0]; // only one entry expected — this IS your global nav config
}