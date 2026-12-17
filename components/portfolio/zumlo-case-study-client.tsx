"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Maximize2 } from "lucide-react"
import { MotionConfig } from "framer-motion"
import {
  LightboxModal,
  SoundToggle,
  ThemeToggle,
} from "@/components/portfolio/editorial-primitives"
import { FooterSection } from "@/components/portfolio/footer-section"
import {
  MotionRevealBlock,
  StarChapterNav,
  StarScrollProgress,
} from "@/components/portfolio/vity-interactive-widgets"
import {
  InteractiveActivitySuite,
  InteractiveBreathingPacer,
  InteractiveCareFlowExplorer,
  InteractiveDesignSystem,
  InteractiveJournalStudio,
  InteractiveMoodSpectrum,
  InteractiveProcessEvolution,
} from "@/components/portfolio/zumlo-interactive-widgets"
import {
  ZumloCompareChapter,
  ZumloPeopleChapter,
  ZumloSolutionChapter,
  ZumloWhyChapter,
} from "@/components/portfolio/zumlo-case-study-chapters"
import {
  MoreDetail,
  ShortVersion,
} from "@/components/portfolio/case-study-scan"
import { CHAPTER_STYLES } from "@/components/portfolio/vity-case-study-chapters"
import { ZUMLO_SUMMARY } from "@/lib/case-study-summary"
import {
  ZUMLO_CHAPTERS,
  ZUMLO_CHAPTER_SCREENS,
} from "@/lib/zumlo-case-study-chapters"
import { CaseStudyStory } from "@/components/portfolio/case-study-story"
import { ZUMLO_STORY } from "@/lib/case-study-story"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { ZUMLO_CASE_STUDY, type ZumloScreen } from "@/lib/zumlo-case-study-data"

export function ZumloCaseStudyClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const galleryItems = useMemo(() => {
    const raw: ZumloScreen[] = [
      ZUMLO_CASE_STUDY.heroShowcase.main,
      ...ZUMLO_CASE_STUDY.heroShowcase.trio,
      ...ZUMLO_CASE_STUDY.situation.onboardingScreens,
      ...ZUMLO_CASE_STUDY.process.comparisons.flatMap((c) => [
        c.previousScreen,
        ...(c.explorationScreen ? [c.explorationScreen] : []),
        c.finalScreen,
      ]),
      ...ZUMLO_CASE_STUDY.action.moods.map((m) => m.image),
      ...ZUMLO_CASE_STUDY.action.journalScreens.map((j) => j.screen),
      ...ZUMLO_CASE_STUDY.action.activityScreens.map((a) => a.screen),
      ...ZUMLO_CASE_STUDY.action.flowSteps.map((s) => s.screen),
      {
        src: "/images/projects/zumlo/somatic-sound-528hz.png",
        width: 375,
        height: 836,
        alt: "Zumlo sound player with play, skip and a progress bar",
        title: "Sound player",
        caption: "A simple sound player with one control.",
      },
      ...ZUMLO_CASE_STUDY.result.systemHighlights,
      ...ZUMLO_CHAPTER_SCREENS,
    ]
    const seen = new Set<string>()
    const deduped: ZumloScreen[] = []
    for (const item of raw) {
      if (!seen.has(item.src)) {
        seen.add(item.src)
        deduped.push(item)
      }
    }
    return deduped
  }, [])

  const openLightboxBySrc = (src: string) => {
    playInterfaceSound("tick")
    const found = galleryItems.findIndex((item) => item.src === src)
    setLightboxIndex(found >= 0 ? found : 0)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="studio-root studio-case-study min-h-screen bg-background font-sans text-foreground selection:bg-[var(--select)] selection:text-white">
        <StarScrollProgress theme="studio" />

        {/* Sticky Minimal Header */}
        <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-[880px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
            <Link
              href="/"
              onClick={() => playInterfaceSound("tick")}
              className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </Link>

            <div className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase sm:flex">
              <span>Zumlo</span>
              <span>/</span>
              <span>Case Study</span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={ZUMLO_CASE_STUDY.meta.figmaUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1 rounded-[4px] border border-border bg-card px-3 py-1 text-[11.5px] font-medium text-foreground transition-colors hover:border-foreground/40 sm:inline-flex"
              >
                Figma <ArrowUpRight className="h-3 w-3" />
              </a>
              <SoundToggle />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-[880px] px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
          {/* Chapter Pill Rail */}
          <div className="sticky top-16 z-30 mb-10 flex justify-start sm:justify-center">
            <StarChapterNav theme="studio" chapters={ZUMLO_CHAPTERS} />
          </div>

          {/* 01 · OVERVIEW */}
          <MotionRevealBlock id="overview" className="scroll-mt-32 space-y-8">
            <div className="space-y-4">
              <div className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                {ZUMLO_CASE_STUDY.meta.eyebrow}
              </div>

              <h1 className="font-sans text-3xl font-medium tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
                {ZUMLO_CASE_STUDY.meta.title}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {ZUMLO_CASE_STUDY.meta.subtitle}
              </p>

              <p className="text-xs text-muted-foreground">
                {ZUMLO_CASE_STUDY.meta.narrativeTag}
              </p>
            </div>

            {/* Metadata Strip */}
            <div className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  Role
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {ZUMLO_CASE_STUDY.meta.role}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  Timeline
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {ZUMLO_CASE_STUDY.meta.timeline}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  Product
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {ZUMLO_CASE_STUDY.meta.product}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  Platform
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {ZUMLO_CASE_STUDY.meta.surfaces}
                </div>
              </div>
            </div>

            <ShortVersion s={CHAPTER_STYLES.studio} items={ZUMLO_SUMMARY} />

            {/* Hero Showcase Composite */}
            <div className="space-y-8">
              <button
                type="button"
                onClick={() =>
                  openLightboxBySrc(ZUMLO_CASE_STUDY.heroShowcase.main.src)
                }
                className="group block w-full cursor-zoom-in text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-border bg-[#E8EFE8]">
                  <img
                    src={ZUMLO_CASE_STUDY.heroShowcase.main.src}
                    width={ZUMLO_CASE_STUDY.heroShowcase.main.width}
                    height={ZUMLO_CASE_STUDY.heroShowcase.main.height}
                    alt={ZUMLO_CASE_STUDY.heroShowcase.main.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>{ZUMLO_CASE_STUDY.heroShowcase.main.caption}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase">
                    <Maximize2 className="h-3 w-3" /> Expand
                  </span>
                </div>
              </button>
            </div>
          </MotionRevealBlock>

          {/* Why, people, solution and comparison */}
          <ZumloWhyChapter theme="studio" />
          <ZumloPeopleChapter theme="studio" />
          <ZumloSolutionChapter
            theme="studio"
            onOpenLightbox={openLightboxBySrc}
          />
          <ZumloCompareChapter theme="studio" />

          {/* V1 audit */}
          <MotionRevealBlock
            id="situation"
            className="mt-24 scroll-mt-32 space-y-8"
          >
            <div className="space-y-3">
              <div className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                {ZUMLO_CASE_STUDY.situation.label}
              </div>
              <h2 className="font-sans text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {ZUMLO_CASE_STUDY.situation.heading}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {ZUMLO_CASE_STUDY.situation.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ZUMLO_CASE_STUDY.situation.problems.map((problem) => (
                <div
                  key={problem.code}
                  className="rounded-[6px] border border-border bg-card p-5"
                >
                  <h3 className="mt-1.5 text-base font-medium text-foreground">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {problem.detail}
                  </p>
                </div>
              ))}
            </div>

            <MoreDetail
              s={CHAPTER_STYLES.studio}
              label="How V1 introduced itself"
              hint="Three screens from the old welcome tour."
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {ZUMLO_CASE_STUDY.situation.onboardingScreens.map((screen) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => openLightboxBySrc(screen.src)}
                    className="group flex cursor-zoom-in flex-col items-center text-left"
                  >
                    <div className="aspect-[375/812] w-[180px] overflow-hidden rounded-[6px] border border-border bg-card p-1.5 transition-colors group-hover:border-foreground/40">
                      <img
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        alt={screen.alt}
                        className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-3 w-full text-center">
                      <div className="text-xs font-medium text-foreground">
                        {screen.title}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                        {screen.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </MoreDetail>
          </MotionRevealBlock>

          {/* 04 · A — ACTION */}
          <MotionRevealBlock
            id="action"
            className="mt-24 scroll-mt-32 space-y-16"
          >
            {/* 01 · Design Process & Previous Screens */}
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  {ZUMLO_CASE_STUDY.action.label}
                </div>
                <h2 className="font-sans text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  {ZUMLO_CASE_STUDY.process.heading}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {ZUMLO_CASE_STUDY.process.lead}
                </p>
              </div>
              <InteractiveProcessEvolution
                theme="studio"
                onOpenLightbox={openLightboxBySrc}
              />
            </div>

            <div className="-space-y-px">
              <MoreDetail
                s={CHAPTER_STYLES.studio}
                label={ZUMLO_CASE_STUDY.action.moodHeading}
                hint={ZUMLO_CASE_STUDY.action.moodLead}
              >
                <InteractiveMoodSpectrum
                  theme="studio"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.studio}
                label={ZUMLO_CASE_STUDY.action.journalHeading}
                hint={ZUMLO_CASE_STUDY.action.journalLead}
              >
                <InteractiveJournalStudio
                  theme="studio"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.studio}
                label={ZUMLO_CASE_STUDY.action.activityHeading}
                hint={ZUMLO_CASE_STUDY.action.activityLead}
              >
                <InteractiveActivitySuite
                  theme="studio"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.studio}
                label={ZUMLO_CASE_STUDY.action.flowsHeading}
                hint={ZUMLO_CASE_STUDY.action.flowsLead}
              >
                <InteractiveCareFlowExplorer
                  theme="studio"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.studio}
                label="Breathe for 30 seconds"
                hint="This is the reset from the Home screen. Press start and follow the circle."
              >
                <InteractiveBreathingPacer
                  theme="studio"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.studio}
                label={ZUMLO_CASE_STUDY.designSystem.heading}
                hint={ZUMLO_CASE_STUDY.designSystem.lead}
              >
                <InteractiveDesignSystem theme="studio" />
              </MoreDetail>
            </div>
          </MotionRevealBlock>

          {/* 05 · R — RESULT */}
          <MotionRevealBlock
            id="result"
            className="mt-24 scroll-mt-32 space-y-10"
          >
            <div className="space-y-3">
              <div className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                {ZUMLO_CASE_STUDY.result.label}
              </div>
              <h2 className="font-sans text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {ZUMLO_CASE_STUDY.result.heading}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {ZUMLO_CASE_STUDY.result.lead}
              </p>
            </div>

            {/* Verified Architecture Shifts Table */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ZUMLO_CASE_STUDY.heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[6px] border border-border bg-card p-4"
                >
                  <div className="font-sans text-2xl font-medium tracking-tight text-foreground">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-foreground">
                    {stat.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                What changed, before and after
              </div>
              <div className="space-y-3">
                {ZUMLO_CASE_STUDY.result.verifiedShifts.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-1 gap-2 rounded-[6px] border border-border bg-card px-4 py-3 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="font-mono text-[11px] font-medium text-foreground sm:col-span-2">
                      {row.dimension}
                    </div>
                    <div className="text-xs text-muted-foreground line-through sm:col-span-3">
                      {row.before}
                    </div>
                    <div className="text-xs font-medium text-foreground sm:col-span-4">
                      {row.after}
                    </div>
                    <div className="text-xs text-muted-foreground sm:col-span-3">
                      {row.effect}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Highlights Screens */}
            <MoreDetail
              s={CHAPTER_STYLES.studio}
              label="More screens"
              hint="Breathing, circles, progress and offline."
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {ZUMLO_CASE_STUDY.result.systemHighlights.map((screen) => (
                  <button
                    key={screen.src}
                    type="button"
                    onClick={() => openLightboxBySrc(screen.src)}
                    className="group flex cursor-zoom-in flex-col items-center text-left"
                  >
                    <div className="aspect-[375/812] w-[160px] overflow-hidden rounded-[6px] border border-border bg-card p-1.5 transition-colors group-hover:border-foreground/40">
                      <img
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        alt={screen.alt}
                        className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-3 w-full text-center">
                      <div className="text-xs font-medium text-foreground">
                        {screen.title}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                        {screen.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </MoreDetail>

            {/* What to measure next */}
            <div>
              <div className="rounded-[8px] border border-border bg-card p-5">
                <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  What to measure next
                </div>
                <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {ZUMLO_CASE_STUDY.result.metricsTracked.map((metric, idx) => (
                    <li
                      key={metric}
                      className="flex items-center gap-3 text-sm text-foreground"
                    >
                      <span className="font-mono text-[11px] text-muted-foreground">
                        0{idx + 1}
                      </span>
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Takeaways */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ZUMLO_CASE_STUDY.learnings.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[6px] border border-border bg-card p-4"
                >
                  <h3 className="text-sm font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>

            {/* Flush-left In the end */}
            <div className="space-y-4 rounded-[8px] border border-border bg-card p-6 sm:p-8">
              <div className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                In the end
              </div>
              <blockquote className="font-sans text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                “{ZUMLO_CASE_STUDY.outcome.closingLine}”
              </blockquote>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {ZUMLO_CASE_STUDY.outcome.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={ZUMLO_CASE_STUDY.meta.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
                >
                  Open Figma Prototype <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/works/vity"
                  onClick={() => playInterfaceSound("tick")}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground/40"
                >
                  Next: Maximem Vity Case Study &rarr;
                </Link>
              </div>
            </div>
          </MotionRevealBlock>
        </article>

        <FooterSection />

        {lightboxIndex !== null && (
          <LightboxModal
            items={galleryItems}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={setLightboxIndex}
          />
        )}

        <CaseStudyStory
          theme="studio"
          story={ZUMLO_STORY}
          paused={lightboxIndex !== null}
        />
      </div>
    </MotionConfig>
  )
}
