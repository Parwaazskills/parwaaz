import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/aitech",
  "AI Consulting & Implementation in Pakistan | Parwaaz",
  "AI readiness, LLM deployment, process automation and governance for organisations in Pakistan and the GCC. Talk to Parwaaz about your AI roadmap."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs trail={[["AI & Advanced Technology", "/aitech"]]} />
      {children}
    </>
  );
}
