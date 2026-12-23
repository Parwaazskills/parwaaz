import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/reskilling",
  "Corporate Upskilling & Coursera for Business | Parwaaz",
  "Skills gap diagnostics, learning programmes, Coursera enterprise deployment and certification for employers in Pakistan. Plan your reskilling with us."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Reskilling & Upskilling", "/reskilling"]]} />
      {children}
    </>
  );
}
