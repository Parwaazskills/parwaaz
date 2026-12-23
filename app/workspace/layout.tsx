import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/workspace",
  "Office Fit-Out, BIM & Workspace Setup Pakistan | Parwaaz",
  "Office search, interior design, BIM, construction management and fit-out for teams setting up in Pakistan. Talk to Parwaaz about your workspace."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Workspace", "/workspace"]]} />
      {children}
    </>
  );
}
