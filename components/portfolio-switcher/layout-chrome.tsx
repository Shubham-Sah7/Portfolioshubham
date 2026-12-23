"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Analytics } from "@vercel/analytics/next"

import NavbarClient from "@/app/components/layout/NavbarClient"
import SmoothScroll from "@/app/components/layout/SmoothScroll"
import ScrollReset from "@/app/components/layout/ScrollReset"
import Footer from "@/app/components/layout/footer"
import AmbientSound from "@/app/components/layout/AmbientSound"
import { ClassicSoundEngine } from "@/app/components/layout/ClassicSoundEngine"
import { usePortfolioEdition } from "@/components/portfolio-switcher/edition-provider"
import { PortfolioSwitcher } from "@/components/portfolio-switcher/portfolio-switcher"
import { RonaldoCompanion } from "@/components/portfolio/ronaldo-companion"
import { FestiveSnow } from "@/components/portfolio/festive-snow"
import { StudioSoundEngine } from "@/components/portfolio/studio-sound-engine"

export function LayoutChrome({ children }: { children: React.ReactNode }) {
  const { effectiveEdition } = usePortfolioEdition()
  const isClassic = effectiveEdition === "classic"
  const isHome = usePathname() === "/"

  return (
    <>
      {isClassic ? <SmoothScroll /> : null}
      <ScrollReset />
      {isClassic ? <NavbarClient /> : null}
      {isClassic ? <AmbientSound /> : null}

      <main
        className={
          isClassic
            ? "bg-[#FEFBF4]"
            : "min-h-screen bg-background text-foreground"
        }
      >
        {children}
        <Analytics />
      </main>

      {isClassic ? <Footer /> : null}
      {isClassic ? <ClassicSoundEngine /> : null}
      {!isClassic ? <StudioSoundEngine /> : null}
      {!isClassic && isHome ? <RonaldoCompanion /> : null}
      <FestiveSnow />
      <PortfolioSwitcher />
    </>
  )
}
