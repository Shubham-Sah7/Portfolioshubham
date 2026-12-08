"use client"

import * as React from "react"

import { usePortfolioEdition } from "@/components/portfolio-switcher/edition-provider"
import { StudioHome } from "@/components/portfolio/studio-home"

export function HomeSwitcherView({
  classicHome,
  initialQueryEdition,
}: {
  classicHome: React.ReactNode
  initialQueryEdition?: string
}) {
  const { effectiveEdition, isHydrated } = usePortfolioEdition()

  // Respect persisted cookie or incoming query hint cleanly on initial SSR/pre-hydration frame
  const showStudio = isHydrated
    ? effectiveEdition === "studio"
    : initialQueryEdition === "studio"

  if (showStudio) {
    return <StudioHome />
  }

  return <>{classicHome}</>
}
