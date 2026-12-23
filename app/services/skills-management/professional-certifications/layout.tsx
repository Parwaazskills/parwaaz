import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services/skills-management/professional-certifications",
  "Professional Certification Pathways in Pakistan | Parwaaz",
  "International digital and professional certifications in AI, cloud and cybersecurity to strengthen careers and teams. Explore pathways with Parwaaz."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Professional Certifications", "/services/skills-management/professional-certifications"]]} />
      {children}
    </>
  );
}
