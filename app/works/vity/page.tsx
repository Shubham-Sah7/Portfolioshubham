import type { Metadata } from 'next';
import { VitySwitcherView } from '@/components/portfolio-switcher/vity-switcher-view';
import { CaseStudyJsonLd } from '@/components/seo/structured-data';
import { buildPageMetadata } from '@/lib/seo';

const title = "Maximem Vity Case Study | Simplifying Personal AI Memory — Shubham Sah";
const description =
  "Product design case study: the cost of re-explaining yourself to every AI, who it affects, and how Vity's redesigned setup gets people to their first recall sooner.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/works/vity",
  type: "article",
  keywords: [
    "Maximem Vity Case Study",
    "AI Memory Layer UX",
    "AI Product Design Case Study",
    "Shubham Sah",
  ],
  image: {
    url: "/images/projects/vity-dashboard-2x.png",
    width: 2880,
    height: 1800,
    alt: "Maximem Vity shared AI memory dashboard interface",
  },
});

export default function VityPage() {
  return (
    <>
      <CaseStudyJsonLd
        title="Maximem Vity — Shared AI Memory Case Study"
        description={description}
        path="/works/vity"
        imagePath="/images/projects/vity-dashboard-2x.png"
        category="AI Product Design"
        datePublished="2026"
      />
      <VitySwitcherView />
    </>
  );
}
