"use client"

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useSyncExternalStore,
} from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { AnimatePresence, motion, MotionConfig } from "framer-motion"

import {
  InteractiveBeforeAfterDeck,
  InteractiveFlowSimulator,
  InteractiveRecallPlayground,
  MotionRevealBlock,
  StarChapterNav,
  StarScrollProgress,
  VITY_EASE,
} from "@/components/portfolio/vity-interactive-widgets"
import {
  CHAPTER_STYLES,
  VityGoalsChapter,
  VityProblemChapter,
  VityUsersChapter,
  VitySolutionChapter,
} from "@/components/portfolio/vity-case-study-chapters"
import {
  MoreDetail,
  ShortVersion,
} from "@/components/portfolio/case-study-scan"
import { VITY_SUMMARY } from "@/lib/case-study-summary"
import {
  VITY_CHAPTERS,
  VITY_SOLUTION_SHOTS,
} from "@/lib/vity-case-study-chapters"
import { CaseStudyStory } from "@/components/portfolio/case-study-story"
import { VITY_STORY } from "@/lib/case-study-story"
import { playInterfaceSound } from "@/lib/interface-sounds"
import {
  VITY_CASE_STUDY_STORY,
  type VityScreenshot,
} from "@/lib/vity-case-study-data"

const STORY = VITY_CASE_STUDY_STORY

interface LightboxItem {
  src: string
  alt: string
  title: string
  caption: string
  width: number
  height: number
}

function buildClassicGallery(): LightboxItem[] {
  const seen = new Set<string>()
  const list: LightboxItem[] = []

  const add = (shot: VityScreenshot) => {
    if (seen.has(shot.src)) return
    seen.add(shot.src)
    list.push({
      src: shot.src,
      alt: shot.alt,
      title: shot.title,
      caption: shot.caption,
      width: shot.width,
      height: shot.height,
    })
  }

  add(STORY.heroImage)
  VITY_SOLUTION_SHOTS.forEach(add)
  STORY.situation.originalScreens.forEach((s) => add(s.screenshot))
  add(STORY.action.boardScreenshot)
  STORY.action.options.forEach((opt) => add(opt.screenshot))
  STORY.action.comparisons.forEach((c) => {
    add(c.before)
    add(c.after)
  })

  return list
}

function ClassicScreenshot({
  shot,
  onOpen,
  priority = false,
  badge,
  compact = false,
}: {
  shot: VityScreenshot
  onOpen: (src: string) => void
  priority?: boolean
  badge?: string
  compact?: boolean
}) {
  const isLightShot =
    shot.src.includes("/original/03-") ||
    shot.src.includes("/original/04-") ||
    shot.src.includes("/original/05-") ||
    shot.src.includes("/original/06-")

  return (
    <figure className="space-y-2">
      {badge ? (
        <span
          className="inline-block text-[10px] font-semibold tracking-widest text-orange-600 uppercase"
          style={{ fontFamily: "geistPixel, sans-serif" }}
        >
          {badge}
        </span>
      ) : null}
      <button
        type="button"
        onClick={() => {
          playInterfaceSound("tick")
          onOpen(shot.src)
        }}
        className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-zinc-200 text-left transition-transform duration-300 hover:scale-[1.008] focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
          isLightShot ? "bg-white" : "bg-[#121212]"
        }`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          unoptimized
          priority={priority}
          className={
            compact
              ? "aspect-[16/10] w-full object-contain"
              : "h-auto w-full object-contain"
          }
        />
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-[4px] bg-zinc-950 px-2.5 py-1 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
          Zoom
        </span>
      </button>
      {!compact ? (
        <figcaption
          className="text-xs leading-relaxed text-zinc-500"
          style={{ fontFamily: "geistPixel, sans-serif" }}
        >
          {shot.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

// False on the server, true in the browser: the lightbox needs document.body.
const subscribeNever = () => () => {}

export default function VityCaseStudy() {
  const [activeLightbox, setActiveLightbox] = useState<number | null>(null)
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )
  const [expFilter, setExpFilter] = useState<"all" | "kept" | "rejected">("all")

  const galleryItems = useMemo(() => buildClassicGallery(), [])

  const openBySrc = useCallback(
    (src: string) => {
      const idx = galleryItems.findIndex((item) => item.src === src)
      setActiveLightbox(idx >= 0 ? idx : 0)
    },
    [galleryItems]
  )

  const filteredOptions = useMemo(() => {
    if (expFilter === "kept") {
      return STORY.action.options.filter(
        (o) => o.status.includes("Adopted") || o.status.includes("Evolved")
      )
    }
    if (expFilter === "rejected") {
      return STORY.action.options.filter(
        (o) => o.status.includes("Rejected") || o.status.includes("Deferred")
      )
    }
    return STORY.action.options
  }, [expFilter])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLightbox(null)
      if (e.key === "ArrowRight" && activeLightbox !== null) {
        setActiveLightbox((prev) => (prev! + 1) % galleryItems.length)
      }
      if (e.key === "ArrowLeft" && activeLightbox !== null) {
        setActiveLightbox(
          (prev) => (prev! - 1 + galleryItems.length) % galleryItems.length
        )
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeLightbox, galleryItems.length])

  return (
    <MotionConfig reducedMotion="user">
      <article
        className="classic-case-study min-h-screen bg-[#FAF9F5] text-zinc-900 selection:bg-orange-500/20 selection:text-orange-950"
        style={{ fontFamily: "geistPixel, sans-serif" }}
      >
        <StarScrollProgress theme="classic" />

        {/* Top Navigation & External Links Strip (clears fixed global pill navbar) */}
        <header className="border-b border-zinc-200/70 bg-[#FAF9F5] px-4 pt-20 pb-3.5 sm:px-8">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <Link
              href="/#work"
              className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-medium whitespace-nowrap text-zinc-500 transition-colors hover:text-zinc-950"
              style={{ fontFamily: "geistPixel, sans-serif" }}
            >
              <ArrowLeft className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-x-1 group-hover:text-zinc-950" />
              <span className="hidden sm:inline">Back to Selected Works</span>
              <span className="sm:hidden">Selected Works</span>
            </Link>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <a
                href={STORY.meta.liveProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium whitespace-nowrap text-zinc-700 transition-colors hover:text-zinc-950 sm:px-3"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                <span className="hidden sm:inline">Live Product</span>
                <span className="sm:hidden">Live</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
              <a
                href={STORY.meta.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm bg-zinc-950 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-orange-600 sm:px-3.5"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                <span className="hidden sm:inline">See Prototype</span>
                <span className="sm:hidden">Prototype</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </header>

        {/* Inline STAR Section Navigation Bar (sits cleanly below Classic pill) */}
        <div className="mx-auto mt-5 flex max-w-5xl justify-center px-4 sm:px-6 md:px-8">
          <StarChapterNav theme="classic" chapters={VITY_CHAPTERS} />
        </div>

        <main className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6 md:px-8">
          {/* 01 — OVERVIEW */}
          <section id="overview" className="mb-16 scroll-mt-24 sm:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: VITY_EASE }}
              className="mb-7 max-w-3xl"
            >
              <span
                className="mb-3 block text-[11px] font-semibold tracking-widest text-orange-600 uppercase"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.meta.eyebrow}
              </span>

              <h1
                className="mb-4 text-4xl leading-[1.08] font-light tracking-tight text-zinc-950 sm:text-5xl md:text-6xl"
                style={{ fontFamily: "SatishSans, sans-serif" }}
              >
                {STORY.meta.title}
              </h1>

              <p
                className="mb-5 text-base leading-relaxed font-light text-zinc-600 sm:text-lg md:text-xl"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.meta.subtitle}
              </p>

            </motion.div>

            <dl className="mb-8 grid grid-cols-2 gap-6 py-2 sm:grid-cols-4">
              <div>
                <dt
                  className="text-[10px] tracking-widest text-zinc-400 uppercase"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  Product
                </dt>
                <dd
                  className="mt-1 text-sm font-medium text-zinc-900"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.meta.product}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[10px] tracking-widest text-zinc-400 uppercase"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  Role
                </dt>
                <dd
                  className="mt-1 text-sm font-medium text-zinc-900"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.meta.role}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[10px] tracking-widest text-zinc-400 uppercase"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  Timeline
                </dt>
                <dd
                  className="mt-1 text-sm font-medium text-zinc-900"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.meta.timeline}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[10px] tracking-widest text-zinc-400 uppercase"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  Surfaces
                </dt>
                <dd
                  className="mt-1 text-sm font-medium text-zinc-900"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.meta.surfaces}
                </dd>
              </div>
            </dl>

            <ShortVersion s={CHAPTER_STYLES.classic} items={VITY_SUMMARY} />

            <ClassicScreenshot
              shot={STORY.heroImage}
              onOpen={openBySrc}
              priority
              badge="Redesigned Workspace"
            />
          </section>

          {/* Problem, users, solution and goals */}
          <VityProblemChapter theme="classic" />
          <VityUsersChapter theme="classic" />
          <VitySolutionChapter
            theme="classic"
            prototypeUrl={STORY.meta.prototypeUrl}
            onOpenLightbox={openBySrc}
          />
          <VityGoalsChapter theme="classic" />

          {/* V1 audit */}
          <MotionRevealBlock id="situation" className="mt-20 mb-16 sm:mb-20">
            <div className="mb-8 max-w-2xl">
              <span
                className="mb-2 block text-[11px] font-semibold tracking-widest text-orange-600 uppercase"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.situation.label}
              </span>
              <h2
                className="mb-3 text-2xl leading-tight font-light tracking-tight text-zinc-950 sm:text-3xl"
                style={{ fontFamily: "SatishSans, sans-serif" }}
              >
                {STORY.situation.heading}
              </h2>
              <p
                className="text-sm leading-relaxed font-light text-zinc-600 sm:text-base"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.situation.lead}
              </p>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STORY.situation.problems.map((p) => (
                <motion.div
                  key={p.code}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-[6px] border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300"
                >
                  <span
                    className="block text-[10px] font-semibold tracking-widest text-orange-600 uppercase"
                    style={{ fontFamily: "geistPixel, sans-serif" }}
                  >
                    Problem {p.code}
                  </span>
                  <h3
                    className="mt-1 text-base font-light text-zinc-950"
                    style={{ fontFamily: "SatishSans, sans-serif" }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="mt-1.5 text-xs leading-relaxed font-light text-zinc-600"
                    style={{ fontFamily: "geistPixel, sans-serif" }}
                  >
                    {p.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <MoreDetail
              s={CHAPTER_STYLES.classic}
              label="Compare both setups, step by step"
              hint="Six old screens against four new ones."
            >
              <InteractiveFlowSimulator
                theme="classic"
                onOpenLightbox={openBySrc}
              />
            </MoreDetail>
          </MotionRevealBlock>

          {/* A — ACTION (EXPLORATIONS, REJECTED FLOWS & INTERACTIVE SPLIT DIFF) */}
          <MotionRevealBlock id="action" className="mt-20 mb-16 sm:mb-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span
                  className="mb-2 block text-[11px] font-semibold tracking-widest text-orange-600 uppercase"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.action.label}
                </span>
                <h2
                  className="mb-3 text-2xl leading-tight font-light tracking-tight text-zinc-950 sm:text-3xl"
                  style={{ fontFamily: "SatishSans, sans-serif" }}
                >
                  {STORY.action.explorationsHeading}
                </h2>
                <p
                  className="text-sm leading-relaxed font-light text-zinc-600 sm:text-base"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.action.explorationsLead}
                </p>
              </div>
            </div>

            <MoreDetail
              s={CHAPTER_STYLES.classic}
              label="See all five directions"
              hint="Two ideas were kept. Three were not, and why."
            >
              <div
                role="tablist"
                aria-label="Filter exploration directions"
                className="flex flex-wrap gap-2"
              >
                {(
                  [
                    { id: "all", label: "All (5)" },
                    { id: "kept", label: "Adopted (2)" },
                    { id: "rejected", label: "Rejected (3)" },
                  ] as const
                ).map((tab) => {
                  const active = expFilter === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        playInterfaceSound("tick")
                        setExpFilter(tab.id)
                      }}
                      className={`cursor-pointer rounded-[4px] border px-2.5 py-1 text-[10.5px] transition-colors ${
                        active
                          ? "border-zinc-950 bg-zinc-950 text-white"
                          : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                      }`}
                      style={{ fontFamily: "geistPixel, sans-serif" }}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
              <figure className="mb-8 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    playInterfaceSound("tick")
                    openBySrc(STORY.action.boardScreenshot.src)
                  }}
                  className="mx-auto block w-full max-w-[829px] cursor-zoom-in overflow-hidden rounded-[8px] border border-zinc-200 bg-[#6F6F6F] p-2 text-left focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:p-3"
                >
                  <Image
                    src={STORY.action.boardScreenshot.src}
                    alt={STORY.action.boardScreenshot.alt}
                    width={STORY.action.boardScreenshot.width}
                    height={STORY.action.boardScreenshot.height}
                    unoptimized
                    className="h-auto w-full rounded-[4px] object-contain"
                  />
                </button>
                <figcaption
                  className="text-xs leading-relaxed text-zinc-500"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.action.boardScreenshot.caption} Click any strip below
                  to zoom.
                </figcaption>
              </figure>

              <motion.div layout className="mb-12 space-y-5">
                <AnimatePresence initial={false}>
                  {filteredOptions.map((opt) => (
                    <motion.div
                      key={opt.code}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="grid items-center gap-5 md:grid-cols-[1fr_1.15fr]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          playInterfaceSound("tick")
                          openBySrc(opt.screenshot.src)
                        }}
                        className="block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-zinc-200 bg-[#6F6F6F] p-2 text-left focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                      >
                        <Image
                          src={opt.screenshot.src}
                          alt={opt.screenshot.alt}
                          width={opt.screenshot.width}
                          height={opt.screenshot.height}
                          unoptimized
                          className="h-auto w-full rounded-[2px] object-contain"
                        />
                      </button>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-semibold tracking-widest text-orange-600 uppercase"
                            style={{ fontFamily: "geistPixel, sans-serif" }}
                          >
                            {opt.code}
                          </span>
                          <span
                            className="text-[10.5px] font-medium text-zinc-600"
                            style={{ fontFamily: "geistPixel, sans-serif" }}
                          >
                            {opt.status}
                          </span>
                        </div>
                        <h3
                          className="text-lg font-light text-zinc-950"
                          style={{ fontFamily: "SatishSans, sans-serif" }}
                        >
                          {opt.name}
                        </h3>
                        <p
                          className="text-xs leading-relaxed font-light text-zinc-600 sm:text-sm"
                          style={{ fontFamily: "geistPixel, sans-serif" }}
                        >
                          {opt.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </MoreDetail>

            {/* Interactive Before / After Curtain Split Deck */}
            <div className="mt-16 space-y-5">
              <div className="max-w-2xl">
                <h3
                  className="mb-2 text-2xl leading-tight font-light tracking-tight text-zinc-950 sm:text-3xl"
                  style={{ fontFamily: "SatishSans, sans-serif" }}
                >
                  {STORY.action.comparisonsHeading}
                </h3>
                <p
                  className="text-sm leading-relaxed font-light text-zinc-600 sm:text-base"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.action.comparisonsLead}
                </p>
              </div>

              <InteractiveBeforeAfterDeck
                comparisons={STORY.action.comparisons}
                theme="classic"
                onOpenLightbox={openBySrc}
              />
            </div>
          </MotionRevealBlock>

          {/* Results */}
          <MotionRevealBlock id="result" className="mt-20">
            <div className="mb-8 max-w-2xl">
              <span
                className="mb-2 block text-[11px] font-semibold tracking-widest text-orange-600 uppercase"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.result.label}
              </span>
              <h2
                className="mb-3 text-2xl leading-tight font-light tracking-tight text-zinc-950 sm:text-3xl"
                style={{ fontFamily: "SatishSans, sans-serif" }}
              >
                {STORY.result.heading}
              </h2>
              <p
                className="text-sm leading-relaxed font-light text-zinc-600 sm:text-base"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.result.lead}
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STORY.heroStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + i * 0.05,
                    ease: VITY_EASE,
                  }}
                  whileHover={{ y: -2 }}
                  className="rounded-[6px] border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300"
                >
                  <p
                    className="text-2xl font-light tracking-tight text-zinc-950 sm:text-3xl"
                    style={{ fontFamily: "SatishSans, sans-serif" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="mt-1 text-xs font-semibold text-zinc-900"
                    style={{ fontFamily: "geistPixel, sans-serif" }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="mt-1 text-[11px] leading-snug text-zinc-500"
                    style={{ fontFamily: "geistPixel, sans-serif" }}
                  >
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mb-6 overflow-x-auto rounded-[8px] border border-zinc-200 bg-white">
              <table className="w-full min-w-[620px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50">
                    <th
                      className="px-4 py-3 text-[10px] font-semibold tracking-widest text-zinc-500 uppercase"
                      style={{ fontFamily: "geistPixel, sans-serif" }}
                    >
                      Dimension
                    </th>
                    <th
                      className="px-4 py-3 text-[10px] font-semibold tracking-widest text-zinc-500 uppercase"
                      style={{ fontFamily: "geistPixel, sans-serif" }}
                    >
                      Before (V1)
                    </th>
                    <th
                      className="px-4 py-3 text-[10px] font-semibold tracking-widest text-zinc-500 uppercase"
                      style={{ fontFamily: "geistPixel, sans-serif" }}
                    >
                      After (Redesigned)
                    </th>
                    <th
                      className="px-4 py-3 text-[10px] font-semibold tracking-widest text-zinc-500 uppercase"
                      style={{ fontFamily: "geistPixel, sans-serif" }}
                    >
                      What it means
                    </th>
                  </tr>
                </thead>
                <tbody
                  className="divide-y divide-zinc-200 text-xs sm:text-sm"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.result.verifiedReductions.map((row) => (
                    <tr
                      key={row.dimension}
                      className="transition-colors hover:bg-zinc-50"
                    >
                      <td className="px-4 py-3 font-medium text-zinc-950">
                        {row.dimension}
                      </td>
                      <td className="px-4 py-3 font-light text-zinc-600">
                        {row.before}
                      </td>
                      <td className="px-4 py-3 font-medium text-zinc-900">
                        {row.after}
                      </td>
                      <td className="px-4 py-3 font-light text-zinc-600">
                        {row.effect}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mb-10 space-y-2 pt-2">
              <span
                className="block text-[10px] font-semibold tracking-widest text-orange-600 uppercase"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                What to measure next
              </span>
              <p
                className="max-w-2xl text-xs leading-relaxed font-light text-zinc-700 sm:text-sm"
                style={{ fontFamily: "geistPixel, sans-serif" }}
              >
                {STORY.result.conversionNarrative}
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1">
                {STORY.result.metricsTracked.map((metric, idx) => (
                  <span
                    key={metric}
                    className="text-[11px] text-zinc-600"
                    style={{ fontFamily: "geistPixel, sans-serif" }}
                  >
                    {idx > 0 ? "/ " : ""}
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <MoreDetail
                s={CHAPTER_STYLES.classic}
                label="Try it: switch memories on and off"
                hint="See how an answer changes with what the AI remembers."
              >
                <InteractiveRecallPlayground theme="classic" />
              </MoreDetail>
            </div>

            {/* Takeaways & Close */}
            <div className="mt-16">
              <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {STORY.learnings.map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-[8px] border border-zinc-200 bg-white p-5"
                  >
                    <h3
                      className="mb-1.5 text-base font-light text-zinc-950"
                      style={{ fontFamily: "SatishSans, sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed font-light text-zinc-600"
                      style={{ fontFamily: "geistPixel, sans-serif" }}
                    >
                      {item.copy}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="max-w-2xl">
                <h3
                  className="mb-4 text-2xl leading-tight font-light tracking-tight text-zinc-950 sm:text-3xl"
                  style={{ fontFamily: "SatishSans, sans-serif" }}
                >
                  {STORY.outcome.heading}
                </h3>

                <blockquote
                  className="mb-4 text-xl leading-snug font-light text-zinc-950 sm:text-2xl"
                  style={{ fontFamily: "SatishSans, sans-serif" }}
                >
                  “{STORY.outcome.closingLine}”
                </blockquote>

                <p
                  className="mb-8 text-sm leading-relaxed font-light text-zinc-600 sm:text-base"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  {STORY.outcome.summary}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={STORY.meta.prototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-zinc-950 px-8 py-4 text-xs font-semibold tracking-wider text-white uppercase transition-all hover:bg-orange-600 sm:w-auto"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  <span>OPEN VITY PROTOTYPE</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={STORY.meta.liveProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-zinc-200 bg-white px-8 py-4 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-all hover:bg-zinc-100 sm:w-auto"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                >
                  <span>VIEW LIVE PRODUCT</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
            </div>
          </MotionRevealBlock>
        </main>

        {/* Fullscreen Lightbox Modal */}
        {mounted &&
          createPortal(
            <AnimatePresence>
              {activeLightbox !== null ? (
                <motion.div
                  key="classic-vity-lightbox"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Screenshot lightbox viewer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="classic-case-study fixed inset-0 z-[99999] flex flex-col justify-between bg-black/95 p-4 backdrop-blur-md sm:p-6"
                  style={{ fontFamily: "geistPixel, sans-serif" }}
                  onClick={() => setActiveLightbox(null)}
                >
                  <div className="mx-auto flex w-full max-w-6xl items-center justify-between py-2 text-white">
                    <div>
                      <p
                        className="text-xs font-medium text-orange-400"
                        style={{ fontFamily: "geistPixel, sans-serif" }}
                      >
                        {galleryItems[activeLightbox].title}
                      </p>
                      <p className="hidden text-[11px] text-zinc-400 sm:block">
                        {galleryItems[activeLightbox].caption}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className="text-xs text-zinc-400"
                        style={{ fontFamily: "geistPixel, sans-serif" }}
                      >
                        {activeLightbox + 1} / {galleryItems.length}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveLightbox(null)
                        }}
                        className="rounded-[4px] p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                        aria-label="Close lightbox"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <motion.div
                    initial={{ scale: 0.97, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.97, opacity: 0 }}
                    transition={{ duration: 0.2, ease: VITY_EASE }}
                    className="relative flex max-h-[85vh] flex-1 items-center justify-center p-2 sm:p-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={galleryItems[activeLightbox].src}
                      alt={galleryItems[activeLightbox].alt}
                      width={galleryItems[activeLightbox].width}
                      height={galleryItems[activeLightbox].height}
                      unoptimized
                      className="max-h-[80vh] w-auto max-w-full rounded-[4px] object-contain"
                    />

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveLightbox(
                          (prev) =>
                            (prev! - 1 + galleryItems.length) %
                            galleryItems.length
                        )
                      }}
                      className="absolute left-2 rounded-[4px] bg-black/50 p-2 text-white/70 backdrop-blur-sm transition-all hover:bg-black/80 hover:text-white sm:left-6"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveLightbox(
                          (prev) => (prev! + 1) % galleryItems.length
                        )
                      }}
                      className="absolute right-2 rounded-[4px] bg-black/50 p-2 text-white/70 backdrop-blur-sm transition-all hover:bg-black/80 hover:text-white sm:right-6"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </motion.div>

                  <div
                    className="py-2 text-center text-xs font-light text-zinc-500"
                    style={{ fontFamily: "geistPixel, sans-serif" }}
                  >
                    Press Esc or click outside to exit · Arrow keys to navigate
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )}

        <CaseStudyStory
          theme="classic"
          story={VITY_STORY}
          paused={activeLightbox !== null}
        />
      </article>
    </MotionConfig>
  )
}
