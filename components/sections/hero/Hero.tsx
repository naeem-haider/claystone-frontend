import { getHero } from "@/lib/strapi/queries/hero";
import HeroClient from "./HeroClient";

export default async function Hero() {
  const data = await getHero();

  return <HeroClient data={data} />;
}