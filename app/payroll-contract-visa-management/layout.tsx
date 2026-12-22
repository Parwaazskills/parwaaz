import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/payroll-contract-visa-management",
  "Payroll, Contract & Visa Management Services | Parwaaz",
  "Contract management, payroll processing, statutory reporting and visa support for your workforce. Ask Parwaaz how we can handle the administration."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["Payroll, Contract & Visa Management", "/payroll-contract-visa-management"]]} />
      {children}
    </>
  );
}
