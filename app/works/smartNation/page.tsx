import type { Metadata } from 'next';
import SmartNation from '../../components/works-pages/smartNation';
import MoreWorks from '../../components/works-pages/MoreWorks';
import ScrollToTop from '../../components/ui/ScrollToTop';
import { CaseStudyJsonLd } from '@/components/seo/structured-data';
import { buildPageMetadata } from '@/lib/seo';

const title = "Smart Nation Case Study | Shubham Sah";
const description =
  "Designing a smart nation dashboard, real-time data visualizers, and urban planning interfaces for smart city infrastructure.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/works/smartNation",
  type: "article",
  keywords: [
    "Smart Nation Case Study",
    "IoT Dashboard UX",
    "Enterprise Data Visualization",
    "Shubham Sah",
  ],
  image: {
    url: "/images/HomeImages/smartnation-tumbnail-home.png",
    width: 1200,
    height: 630,
    alt: "Smart Nation real-time urban infrastructure dashboard",
  },
});

export default function SmartNationPage() {
  return (
    <div className="bg-white min-h-screen">
      <CaseStudyJsonLd
        title="Smart Nation — IoT & Urban Dashboard Case Study"
        description={description}
        path="/works/smartNation"
        imagePath="/images/HomeImages/smartnation-tumbnail-home.png"
        category="Enterprise IoT Product Design"
      />
      <SmartNation />
      <MoreWorks current="/works/smartNation" />
      <ScrollToTop />
    </div>
  );
}