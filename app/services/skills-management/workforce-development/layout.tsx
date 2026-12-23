import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services/skills-management/workforce-development",
  "Workforce Development Programmes in Pakistan | Parwaaz",
  "Sector-specific learning pathways that build employability, productivity and digital readiness. Develop your workforce capability with Parwaaz."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Workforce Development", "/services/skills-management/workforce-development"]]} />
      {children}
    </>
  );
}
