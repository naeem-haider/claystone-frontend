import { getNavigationBar } from "@/lib/strapi/queries/navigation";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const data = await getNavigationBar();

  return <NavbarClient data={data} />;
}
