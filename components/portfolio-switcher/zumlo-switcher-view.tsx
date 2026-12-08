"use client"

import ZumloCaseStudy from "@/app/components/works-pages/zumloCaseStudy"
import { usePortfolioEdition } from "@/components/portfolio-switcher/edition-provider"
import { ZumloCaseStudyClient } from "@/components/portfolio/zumlo-case-study-client"

export function ZumloSwitcherView() {
  const { effectiveEdition } = usePortfolioEdition()
  return effectiveEdition === "studio" ? (
    <ZumloCaseStudyClient />
  ) : (
    <ZumloCaseStudy />
  )
}
