import LmsPage from "./LmsPage";
import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services/lms",
  "LMS in Pakistan: Coursera, Gnowbe & Educative | Parwaaz",
  "Custom LMS solutions in Pakistan, plus Coursera, Gnowbe and Educative for your teams. Choose the learning platform that fits your people. Talk to us."
);

export default function Page() {
  return (
    <>
      <Breadcrumbs trail={[["LMS", "/services/lms"]]} />
      <LmsPage />
    </>
  );
}
