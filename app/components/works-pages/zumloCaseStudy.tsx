"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react"
import {
  MotionRevealBlock,
  StarChapterNav,
  StarScrollProgress,
  VITY_EASE,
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

// False on the server, true in the browser: the lightbox needs document.body.
const subscribeNever = () => () => {}

export default function ZumloCaseStudy() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )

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

  const openLightboxBySrc = useCallback(
    (src: string) => {
      playInterfaceSound("tick")
      const idx = galleryItems.findIndex((item) => item.src === src)
      setLightboxIndex(idx >= 0 ? idx : 0)
    },
    [galleryItems]
  )

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null) return null
        return (prev + delta + galleryItems.length) % galleryItems.length
      })
    },
    [galleryItems.length]
  )

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox()
      if (event.key === "ArrowRight") stepLightbox(1)
      if (event.key === "ArrowLeft") stepLightbox(-1)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [lightboxIndex, closeLightbox, stepLightbox])

  const activeScreen =
    lightboxIndex !== null ? (galleryItems[lightboxIndex] ?? null) : null

  return (
    <MotionConfig reducedMotion="user">
      <div className="classic-case-study min-h-screen bg-[#FAF9F5] font-['geistPixel'] font-normal text-[#141414] selection:bg-[#FA9A46]/30">
        <StarScrollProgress theme="classic" />

        {/* Classic Navigation Header clearing fixed global NavbarClient */}
        <header className="bg-[#FAF9F5] pt-20 pb-3.5">
          <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                onClick={() => playInterfaceSound("tick")}
                className="inline-flex items-center gap-2 font-['geistPixel'] text-xs text-[#5A564E] transition-colors hover:text-[#141414]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Work</span>
              </Link>

              <div className="flex items-center gap-3">
                <a
                  href={ZUMLO_CASE_STUDY.meta.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-[#DFDBD0] bg-white px-3.5 py-1.5 font-['geistPixel'] text-[11px] text-[#141414] transition-colors hover:border-[#C25E00]"
                >
                  View Figma <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="mx-auto mt-5 flex justify-start sm:justify-center">
              <StarChapterNav theme="classic" chapters={ZUMLO_CHAPTERS} />
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-[1040px] px-5 py-10 sm:px-8 sm:py-14">
          {/* 01 · OVERVIEW */}
          <MotionRevealBlock id="overview" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <div className="font-['geistPixel'] text-[11px] tracking-[0.14em] text-[#C25E00] uppercase">
                {ZUMLO_CASE_STUDY.meta.eyebrow}
              </div>

              <h1 className="font-['geistPixel'] text-3xl font-normal tracking-tight text-[#141414] sm:text-5xl sm:leading-[1.1]">
                {ZUMLO_CASE_STUDY.meta.title}
              </h1>

              <p className="max-w-2xl font-['geistPixel'] text-base leading-relaxed text-[#524F48] sm:text-lg">
                {ZUMLO_CASE_STUDY.meta.subtitle}
              </p>

              <p className="font-['geistPixel'] text-xs text-[#6B665D]">
                {ZUMLO_CASE_STUDY.meta.narrativeTag}
              </p>
            </div>

            {/* Metadata Strip */}
            <div className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-4">
              <div>
                <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#7A756B] uppercase">
                  Role
                </div>
                <div className="mt-1 font-['geistPixel'] text-sm font-normal text-[#141414]">
                  {ZUMLO_CASE_STUDY.meta.role}
                </div>
              </div>
              <div>
                <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#7A756B] uppercase">
                  Timeline
                </div>
                <div className="mt-1 font-['geistPixel'] text-sm font-normal text-[#141414]">
                  {ZUMLO_CASE_STUDY.meta.timeline}
                </div>
              </div>
              <div>
                <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#7A756B] uppercase">
                  Product
                </div>
                <div className="mt-1 font-['geistPixel'] text-sm font-normal text-[#141414]">
                  {ZUMLO_CASE_STUDY.meta.product}
                </div>
              </div>
              <div>
                <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#7A756B] uppercase">
                  Platform
                </div>
                <div className="mt-1 font-['geistPixel'] text-sm font-normal text-[#141414]">
                  {ZUMLO_CASE_STUDY.meta.surfaces}
                </div>
              </div>
            </div>

            <ShortVersion s={CHAPTER_STYLES.classic} items={ZUMLO_SUMMARY} />

            {/* Hero Showcase */}
            <div className="space-y-8">
              <button
                type="button"
                onClick={() =>
                  openLightboxBySrc(ZUMLO_CASE_STUDY.heroShowcase.main.src)
                }
                className="group block w-full cursor-zoom-in text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#EAE7DF] bg-[#E8EFE8]">
                  <img
                    src={ZUMLO_CASE_STUDY.heroShowcase.main.src}
                    width={ZUMLO_CASE_STUDY.heroShowcase.main.width}
                    height={ZUMLO_CASE_STUDY.heroShowcase.main.height}
                    alt={ZUMLO_CASE_STUDY.heroShowcase.main.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[#625E56]">
                  <span className="font-['geistPixel']">
                    {ZUMLO_CASE_STUDY.heroShowcase.main.caption}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-['geistPixel'] text-[10px] text-[#C25E00] uppercase">
                    <Maximize2 className="h-3 w-3" /> Expand
                  </span>
                </div>
              </button>
            </div>
          </MotionRevealBlock>

          {/* Why, people, solution and comparison */}
          <ZumloWhyChapter theme="classic" />
          <ZumloPeopleChapter theme="classic" />
          <ZumloSolutionChapter
            theme="classic"
            onOpenLightbox={openLightboxBySrc}
          />
          <ZumloCompareChapter theme="classic" />

          {/* V1 audit */}
          <MotionRevealBlock
            id="situation"
            className="mt-24 scroll-mt-24 space-y-8"
          >
            <div className="space-y-3">
              <div className="font-['geistPixel'] text-[11px] tracking-[0.14em] text-[#C25E00] uppercase">
                {ZUMLO_CASE_STUDY.situation.label}
              </div>
              <h2 className="font-['geistPixel'] text-2xl font-normal tracking-tight text-[#141414] sm:text-3xl">
                {ZUMLO_CASE_STUDY.situation.heading}
              </h2>
              <p className="max-w-2xl font-['geistPixel'] text-sm leading-relaxed text-[#524F48] sm:text-base">
                {ZUMLO_CASE_STUDY.situation.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ZUMLO_CASE_STUDY.situation.problems.map((problem) => (
                <div
                  key={problem.code}
                  className="rounded-[6px] border border-[#EAE7DF] bg-white p-5"
                >
                  <h3 className="mt-1.5 font-['SatishSans'] text-base font-normal text-[#141414]">
                    {problem.title}
                  </h3>
                  <p className="mt-2 font-['geistPixel'] text-sm leading-relaxed text-[#5A564E]">
                    {problem.detail}
                  </p>
                </div>
              ))}
            </div>

            <MoreDetail
              s={CHAPTER_STYLES.classic}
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
                    <div className="aspect-[375/812] w-[180px] overflow-hidden rounded-[6px] border border-[#EAE7DF] bg-white p-1.5 transition-colors group-hover:border-[#C25E00]">
                      <img
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        alt={screen.alt}
                        className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-3 w-full text-center">
                      <div className="font-['geistPixel'] text-xs font-normal text-[#141414]">
                        {screen.title}
                      </div>
                      <p className="mt-0.5 font-['geistPixel'] text-[11px] leading-relaxed text-[#625E56]">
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
            className="mt-24 scroll-mt-24 space-y-16"
          >
            {/* 01 · Process & Previous Screens */}
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="font-['geistPixel'] text-[11px] tracking-[0.14em] text-[#C25E00] uppercase">
                  {ZUMLO_CASE_STUDY.action.label}
                </div>
                <h2 className="font-['geistPixel'] text-2xl font-normal tracking-tight text-[#141414] sm:text-3xl">
                  {ZUMLO_CASE_STUDY.process.heading}
                </h2>
                <p className="max-w-2xl font-['geistPixel'] text-sm leading-relaxed text-[#524F48] sm:text-base">
                  {ZUMLO_CASE_STUDY.process.lead}
                </p>
              </div>
              <InteractiveProcessEvolution
                theme="classic"
                onOpenLightbox={openLightboxBySrc}
              />
            </div>

            <div className="-space-y-px">
              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label={ZUMLO_CASE_STUDY.action.moodHeading}
                hint={ZUMLO_CASE_STUDY.action.moodLead}
              >
                <InteractiveMoodSpectrum
                  theme="classic"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label={ZUMLO_CASE_STUDY.action.journalHeading}
                hint={ZUMLO_CASE_STUDY.action.journalLead}
              >
                <InteractiveJournalStudio
                  theme="classic"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label={ZUMLO_CASE_STUDY.action.activityHeading}
                hint={ZUMLO_CASE_STUDY.action.activityLead}
              >
                <InteractiveActivitySuite
                  theme="classic"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label={ZUMLO_CASE_STUDY.action.flowsHeading}
                hint={ZUMLO_CASE_STUDY.action.flowsLead}
              >
                <InteractiveCareFlowExplorer
                  theme="classic"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label="Breathe for 30 seconds"
                hint="This is the reset from the Home screen. Press start and follow the circle."
              >
                <InteractiveBreathingPacer
                  theme="classic"
                  onOpenLightbox={openLightboxBySrc}
                />
              </MoreDetail>

              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label={ZUMLO_CASE_STUDY.designSystem.heading}
                hint={ZUMLO_CASE_STUDY.designSystem.lead}
              >
                <InteractiveDesignSystem theme="classic" />
              </MoreDetail>
            </div>
          </MotionRevealBlock>

          {/* 05 · R — RESULT */}
          <MotionRevealBlock
            id="result"
            className="mt-24 scroll-mt-24 space-y-10"
          >
            <div className="space-y-3">
              <div className="font-['geistPixel'] text-[11px] tracking-[0.14em] text-[#C25E00] uppercase">
                {ZUMLO_CASE_STUDY.result.label}
              </div>
              <h2 className="font-['geistPixel'] text-2xl font-normal tracking-tight text-[#141414] sm:text-3xl">
                {ZUMLO_CASE_STUDY.result.heading}
              </h2>
              <p className="max-w-2xl font-['geistPixel'] text-sm leading-relaxed text-[#524F48] sm:text-base">
                {ZUMLO_CASE_STUDY.result.lead}
              </p>
            </div>

            {/* Verified Architecture Shifts */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {ZUMLO_CASE_STUDY.heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[6px] border border-[#EAE7DF] bg-white p-4"
                >
                  <div className="font-['geistPixel'] text-2xl font-normal tracking-tight text-[#063F50]">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-['geistPixel'] text-xs font-normal text-[#141414]">
                    {stat.label}
                  </div>
                  <p className="mt-1.5 font-['geistPixel'] text-xs leading-relaxed text-[#625E56]">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#7A756B] uppercase">
                What changed, before and after
              </div>
              <div className="space-y-3">
                {ZUMLO_CASE_STUDY.result.verifiedShifts.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-1 gap-2 rounded-[6px] border border-[#EAE7DF] bg-white px-4 py-3 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="font-['geistPixel'] text-[11px] font-medium text-[#063F50] sm:col-span-2">
                      {row.dimension}
                    </div>
                    <div className="font-['geistPixel'] text-xs text-[#7D7870] line-through sm:col-span-3">
                      {row.before}
                    </div>
                    <div className="font-['geistPixel'] text-xs font-normal text-[#141414] sm:col-span-4">
                      {row.after}
                    </div>
                    <div className="font-['geistPixel'] text-xs text-[#5A564E] sm:col-span-3">
                      {row.effect}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Highlights Screens */}
            <MoreDetail
              s={CHAPTER_STYLES.classic}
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
                    <div className="aspect-[375/812] w-[160px] overflow-hidden rounded-[6px] border border-[#EAE7DF] bg-white p-1.5 transition-colors group-hover:border-[#C25E00]">
                      <img
                        src={screen.src}
                        width={screen.width}
                        height={screen.height}
                        alt={screen.alt}
                        className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-3 w-full text-center">
                      <div className="font-['geistPixel'] text-xs font-normal text-[#141414]">
                        {screen.title}
                      </div>
                      <p className="mt-0.5 font-['geistPixel'] text-[11px] leading-relaxed text-[#625E56]">
                        {screen.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </MoreDetail>

            {/* What to measure next */}
            <div>
              <div className="rounded-[8px] border border-[#EAE7DF] bg-white p-5">
                <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#1E6E52] uppercase">
                  What to measure next
                </div>
                <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {ZUMLO_CASE_STUDY.result.metricsTracked.map((metric, idx) => (
                    <li
                      key={metric}
                      className="flex items-center gap-3 font-['geistPixel'] text-sm text-[#141414]"
                    >
                      <span className="font-['geistPixel'] text-[11px] text-[#C25E00]">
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
                  className="rounded-[6px] border border-[#EAE7DF] bg-white p-4"
                >
                  <h3 className="font-['SatishSans'] text-sm font-normal text-[#141414]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-['geistPixel'] text-xs leading-relaxed text-[#625E56]">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>

            {/* Flush-left In the end */}
            <div className="space-y-4 rounded-[8px] border border-[#EAE7DF] bg-white p-6 sm:p-8">
              <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-[#C25E00] uppercase">
                In the end
              </div>
              <blockquote className="font-['geistPixel'] text-xl font-normal tracking-tight text-[#141414] sm:text-2xl">
                “{ZUMLO_CASE_STUDY.outcome.closingLine}”
              </blockquote>
              <p className="max-w-2xl font-['geistPixel'] text-sm leading-relaxed text-[#524F48]">
                {ZUMLO_CASE_STUDY.outcome.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={ZUMLO_CASE_STUDY.meta.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#063F50] px-4 py-2 font-['geistPixel'] text-xs font-medium text-white transition-colors hover:bg-[#043949]"
                >
                  Open Figma Prototype <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/works/vity"
                  onClick={() => playInterfaceSound("tick")}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#DFDBD0] bg-[#FAF9F5] px-4 py-2 font-['geistPixel'] text-xs text-[#141414] transition-colors hover:border-[#C25E00]"
                >
                  Next: Maximem Vity Case Study &rarr;
                </Link>
              </div>
            </div>
          </MotionRevealBlock>
        </article>

        {/* Classic Lightbox Portal */}
        {mounted &&
          createPortal(
            <AnimatePresence>
              {activeScreen && lightboxIndex !== null && (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeScreen.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: VITY_EASE }}
                  onClick={closeLightbox}
                  className="classic-case-study fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 font-['geistPixel'] font-normal backdrop-blur-sm sm:p-8"
                >
                  <motion.div
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.96, opacity: 0 }}
                    transition={{ duration: 0.22, ease: VITY_EASE }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[8px] border border-white/15 bg-[#111315] p-4 text-white sm:p-6"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-['geistPixel'] text-[10px] tracking-[0.12em] text-white/60 uppercase">
                          {lightboxIndex + 1} / {galleryItems.length}
                        </div>
                        <h4 className="font-['SatishSans'] text-sm font-normal text-white">
                          {activeScreen.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={closeLightbox}
                        aria-label="Close lightbox"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-white/15 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[6px] bg-black/40 p-3">
                      <img
                        src={activeScreen.src}
                        width={activeScreen.width}
                        height={activeScreen.height}
                        alt={activeScreen.alt}
                        style={
                          activeScreen.width && activeScreen.width <= 450
                            ? {
                                maxWidth: `${Math.max(activeScreen.width, 390)}px`,
                              }
                            : undefined
                        }
                        className="max-h-[68vh] w-auto max-w-full rounded-[4px] object-contain"
                      />
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-white/75">
                        {activeScreen.caption}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => stepLightbox(-1)}
                          aria-label="Previous image"
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-white/15 px-3 py-1 font-['geistPixel'] text-[11px] text-white/85 hover:bg-white/10"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" /> Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => stepLightbox(1)}
                          aria-label="Next image"
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-white/15 px-3 py-1 font-['geistPixel'] text-[11px] text-white/85 hover:bg-white/10"
                        >
                          Next <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}

        <CaseStudyStory
          theme="classic"
          story={ZUMLO_STORY}
          paused={lightboxIndex !== null}
        />
      </div>
    </MotionConfig>
  )
}
