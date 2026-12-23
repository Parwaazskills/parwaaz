import DigitalLearningPage from "./DigitalLearningPage";
import { Breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services/digital-learning",
  "E-Learning Content Digitization in Pakistan | Parwaaz",
  "Your best training is stuck in slides and binders. Parwaaz turns it into digital courses and moves your training online. Talk to us."
);

export default function Page() {
  return (
    <>
      <Breadcrumbs trail={[["Content Digitization", "/services/digital-learning"]]} />
      <DigitalLearningPage />
    </>
  );
}
