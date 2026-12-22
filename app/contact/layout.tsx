import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact Parwaaz | Lahore, Karachi, Islamabad & Singapore",
  "Contact Parwaaz about workforce, talent, AI, consulting or workspace projects. Call +92 300 2855800 or email contact@parwaaz.co."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Contact", "/contact"]]} />
      {children}
    </>
  );
}
