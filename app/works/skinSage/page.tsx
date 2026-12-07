import type { Metadata } from 'next';
import SkinSage from '../../components/works-pages/skinSage';
import MoreWorks from '../../components/works-pages/MoreWorks';
import ScrollToTop from '../../components/ui/ScrollToTop';
import { CaseStudyJsonLd } from '@/components/seo/structured-data';
import { buildPageMetadata } from '@/lib/seo';

const title = "SkinSage Case Study | Shubham Sah";
const description =
  "Designing an AI skin health analysis and personalized dermatology advice application interface.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/works/skinSage",
  type: "article",
  keywords: [
    "SkinSage Case Study",
    "AI Dermatology Mobile UX",
    "HealthTech Mobile App Design",
    "Shubham Sah",
  ],
});

export default function SkinSagePage() {
  return (
    <div className="bg-white min-h-screen">
      <CaseStudyJsonLd
        title="SkinSage — AI Dermatology App Case Study"
        description={description}
        path="/works/skinSage"
        category="AI HealthTech Mobile UX"
      />
      <SkinSage />
      <MoreWorks current="/works/skinSage" />
      <ScrollToTop />
    </div>
  );
}
