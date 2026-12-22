import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/international-recruitment",
  "AI & Emerging Technology Skills Pathways | Parwaaz",
  "Applied learning, automation capability and emerging technology pathways for organisations and professionals adapting to AI. Partner with Parwaaz."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["AI & Emerging Technologies", "/international-recruitment"]]} />
      {children}
    </>
  );
}
