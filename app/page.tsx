import HomeClient from "./HomeClient";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Parwaaz: Workforce, AI & Talent Solutions, Pakistan & GCC",
  "Parwaaz builds workforce capability, AI and digital infrastructure and talent pathways for governments and businesses in Pakistan and the GCC."
);

export default function Page() {
  return <HomeClient />;
}
