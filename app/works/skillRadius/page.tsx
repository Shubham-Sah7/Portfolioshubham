import type { Metadata } from 'next';
import SkillRadius from '../../components/works-pages/skillRadius';
import MoreWorks from '../../components/works-pages/MoreWorks';
import ScrollToTop from '../../components/ui/ScrollToTop';
import { CaseStudyJsonLd } from '@/components/seo/structured-data';
import { buildPageMetadata } from '@/lib/seo';

const title = "Skill Radius Case Study | Shubham Sah";
const description =
  "Designing an AI-driven learning and skill tracking platform for corporate enterprise workforce planning.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/works/skillRadius",
  type: "article",
  keywords: [
    "Skill Radius Case Study",
    "Enterprise EdTech UX",
    "AI Workforce Learning Platform",
    "Shubham Sah",
  ],
});

export default function SkillRadiusPage() {
  return (
    <div className="bg-white min-h-screen">
      <CaseStudyJsonLd
        title="Skill Radius — AI Workforce Learning Case Study"
        description={description}
        path="/works/skillRadius"
        category="Enterprise SaaS Design"
      />
      <SkillRadius />
      <MoreWorks current="/works/skillRadius" />
      <ScrollToTop />
    </div>
  );
}
