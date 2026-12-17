import { ZumloSwitcherView } from "@/components/portfolio-switcher/zumlo-switcher-view"
import { CaseStudyJsonLd } from "@/components/seo/structured-data"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Zumlo — Mental Wellbeing App Case Study · Shubham Sah",
  description:
    "Why Zumlo was founded, who it is for, and how it supports people on the days between appointments. A mental wellbeing product design case study.",
  path: "/works/zumlo",
  type: "article",
  keywords: [
    "Zumlo case study",
    "Mental health app UX",
    "Mobile wellbeing design",
    "Shubham Sah",
  ],
  image: {
    url: "/images/projects/zumlo.png",
    width: 2880,
    height: 1800,
    alt: "Zumlo mobile wellbeing app screens",
  },
})

export default function ZumloCaseStudyPage() {
  return (
    <>
      <CaseStudyJsonLd
        title="Zumlo — Mental Wellbeing App Case Study"
        description="Designing an approachable mobile wellbeing app centered around 30-second resets, visual mood check-ins, and zero-guilt daily habits."
        path="/works/zumlo"
        imagePath="/images/projects/zumlo.png"
        category="Wellbeing · Mobile UX Design"
        datePublished="2025-06-01"
      />
      <ZumloSwitcherView />
    </>
  )
}
