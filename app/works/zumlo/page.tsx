import { ZumloSwitcherView } from "@/components/portfolio-switcher/zumlo-switcher-view"
import { CaseStudyJsonLd } from "@/components/seo/structured-data"
import { buildPageMetadata } from "@/lib/seo"

export const metadata = buildPageMetadata({
  title: "Zumlo — Wellbeing App STAR Case Study · Shubham Sah",
  description:
    "How Zumlo removes self-care friction with 30-second somatic resets, a 5-state affective mood spectrum, and guilt-free 5-minute daily habits.",
  path: "/works/zumlo",
  type: "article",
  keywords: [
    "Zumlo case study",
    "Mental health app UX",
    "Mobile wellbeing design",
    "STAR case study",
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
        title="Zumlo — Wellbeing App STAR Case Study"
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
