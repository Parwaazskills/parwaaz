import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/talent",
  "Overseas Recruitment from Pakistan to the GCC | Parwaaz",
  "Recruitment, visa services, payroll and workforce deployment connecting Pakistani talent with employers in the GCC and beyond. Discuss your hiring needs."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Talent Mobility", "/talent"]]} />
      {children}
    </>
  );
}
