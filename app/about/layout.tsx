import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Parwaaz: Human Capital & Technology in Pakistan & GCC",
  "Parwaaz connects AI, workforce development, talent mobility, advisory and infrastructure across Pakistan and the GCC. See who we are and what we value."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["About", "/about"]]} />
      {children}
    </>
  );
}
