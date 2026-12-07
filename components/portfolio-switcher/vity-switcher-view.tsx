"use client"

import * as React from "react"

import VityCaseStudy from "@/app/components/works-pages/vityCaseStudy"
import ScrollToTop from "@/app/components/ui/ScrollToTop"
import { usePortfolioEdition } from "@/components/portfolio-switcher/edition-provider"
import { VityCaseStudyClient } from "@/components/portfolio/vity-case-study-client"

export function VitySwitcherView() {
  const { effectiveEdition } = usePortfolioEdition()

  if (effectiveEdition === "studio") {
    return <VityCaseStudyClient />
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen">
      <VityCaseStudy />
      <ScrollToTop />
    </div>
  )
}
