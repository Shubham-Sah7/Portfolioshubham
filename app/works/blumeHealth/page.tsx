import type { Metadata } from 'next';
import BlumeHealth from '../../components/works-pages/blumeHealth';
import MoreWorks from '../../components/works-pages/MoreWorks';
import ScrollToTop from '../../components/ui/ScrollToTop';
import { CaseStudyJsonLd } from '@/components/seo/structured-data';
import { buildPageMetadata } from '@/lib/seo';

const title = "Blume Health Case Study | Shubham Sah";
const description =
  "Redesigning maternal healthcare systems and patient management workflows into a clean, modern digital platform.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/works/blumeHealth",
  type: "article",
  keywords: [
    "Blume Health Case Study",
    "Maternal Healthcare UX",
    "HealthTech Product Design",
    "Shubham Sah",
  ],
});

export default function BlumeHealthPage() {
  return (
    <div className="bg-white min-h-screen">
      <CaseStudyJsonLd
        title="Blume Health — Maternal Healthcare UX Case Study"
        description={description}
        path="/works/blumeHealth"
        category="HealthTech Product Design"
      />
      <BlumeHealth />
      <MoreWorks current="/works/blumeHealth" />
      <ScrollToTop />
    </div>
  );
}
