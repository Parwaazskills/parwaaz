import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/consulting",
  "Management & Workforce Consulting in Pakistan | Parwaaz",
  "Digital transformation, HR design, workforce research, market entry and programme management for government and enterprise. Start a conversation."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Consulting", "/consulting"]]} />
      {children}
    </>
  );
}
