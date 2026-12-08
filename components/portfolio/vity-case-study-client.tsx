"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { AnimatePresence, motion, MotionConfig } from "framer-motion"

import {
  LightboxImage,
  LightboxModal,
  ThemeToggle,
} from "@/components/portfolio/editorial-primitives"
import {
  InteractiveBeforeAfterDeck,
  InteractiveFlowSimulator,
  InteractiveRecallPlayground,
  MotionRevealBlock,
  StarChapterNav,
  StarScrollProgress,
  VITY_EASE,
} from "@/components/portfolio/vity-interactive-widgets"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { PROFILE } from "@/lib/portfolio-data"
import {
  VITY_CASE_STUDY_STORY,
  type VityScreenshot,
} from "@/lib/vity-case-study-data"

const STORY = VITY_CASE_STUDY_STORY

function buildLightboxList(): LightboxImage[] {
  const seen = new Set<string>()
  const list: LightboxImage[] = []

  const add = (shot: VityScreenshot) => {
    if (seen.has(shot.src)) return
    seen.add(shot.src)
    list.push({
      src: shot.src,
      width: shot.width,
      height: shot.height,
      alt: shot.alt,
      title: shot.title,
      caption: shot.caption,
    })
  }

  add(STORY.heroImage)
  STORY.situation.originalScreens.forEach((s) => add(s.screenshot))
  STORY.task.productScreens.forEach(add)
  add(STORY.action.boardScreenshot)
  STORY.action.options.forEach((opt) => add(opt.screenshot))
  STORY.action.comparisons.forEach((c) => {
    add(c.before)
    add(c.after)
  })
  STORY.result.shippedBlocks.forEach((block) => {
    if ("pair" in block && block.pair) block.pair.forEach(add)
    if ("listScreenshot" in block && block.listScreenshot) {
      add(block.listScreenshot)
    }
  })

  return list
}

function StudioScreenshotButton({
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
        <span className="inline-block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          {badge}
        </span>
      ) : null}
      <button
        type="button"
        onClick={() => {
          playInterfaceSound("tick")
          onOpen(shot.src)
        }}
        className={`group/shot relative block w-full cursor-zoom-in overflow-hidden rounded-[8px] border border-border text-left transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25 ${
          isLightShot ? "bg-white" : "bg-[#121212]"
        }`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          priority={priority}
          unoptimized
          className={
            compact
              ? "aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover/shot:scale-[1.012]"
              : "h-auto w-full object-contain transition-transform duration-300 group-hover/shot:scale-[1.012]"
          }
        />
      </button>
      {!compact ? (
        <figcaption className="flex items-baseline justify-between gap-4 text-[11.5px] leading-[1.45] text-muted-foreground">
          <span>{shot.caption}</span>
          <span className="hidden shrink-0 font-mono text-[10.5px] text-muted-foreground/70 sm:inline">
            Zoom
          </span>
        </figcaption>
      ) : null}
    </figure>
  )
}

function StarBadge({ label }: { label: string }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
      {label}
    </p>
  )
}

export function VityCaseStudyClient() {
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)
  const [expFilter, setExpFilter] = React.useState<"all" | "kept" | "rejected">("all")
  const galleryImages = React.useMemo(() => buildLightboxList(), [])

  const openBySrc = React.useCallback(
    (src: string) => {
      const idx = galleryImages.findIndex((img) => img.src === src)
      setLightboxIdx(idx >= 0 ? idx : 0)
    },
    [galleryImages]
  )

  const filteredOptions = React.useMemo(() => {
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="studio-root studio-case-study min-h-screen bg-background font-sans text-foreground antialiased">
        <StarScrollProgress theme="studio" />

        {/* Top Bar */}
        <header className="mx-auto flex w-full max-w-[880px] items-center justify-between gap-3 border-b border-border px-6 pb-4 pt-10 sm:pt-14">
          <Link
            href="/#projects"
            className="group/back inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-150 group-hover/back:-translate-x-[2px]" />
            <span className="hidden sm:inline">Back to Selected Works</span>
            <span className="sm:hidden">Works</span>
          </Link>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={STORY.meta.liveProductUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[12px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="hidden sm:inline">Live Product</span>
              <span className="sm:hidden">Live</span>
              <ArrowUpRight className="size-3" />
            </a>
            <a
              href={STORY.meta.prototypeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[12px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
            >
              <span className="hidden sm:inline">See Prototype</span>
              <span className="sm:hidden">Prototype</span>
              <ArrowUpRight className="size-3" />
            </a>
            <ThemeToggle />
          </div>
        </header>

        {/* Sticky STAR Section Switcher */}
        <div className="sticky top-3 z-30 mx-auto mt-4 flex max-w-[880px] justify-center px-6">
          <StarChapterNav theme="studio" />
        </div>

        <main className="mx-auto w-full max-w-[880px] px-6 py-8 sm:py-12">
          <article className="space-y-14 sm:space-y-16">
            {/* 01 — OVERVIEW */}
            <section id="overview" className="scroll-mt-24 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: VITY_EASE }}
                className="max-w-[66ch] space-y-3.5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
                  {STORY.meta.eyebrow}
                </p>
                <h1 className="font-sans text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[42px]">
                  {STORY.meta.title}
                </h1>
                <p className="text-[16.5px] leading-[1.58] text-muted-foreground sm:text-[18px]">
                  {STORY.meta.subtitle}
                </p>
                <p className="text-[13px] tracking-[0.01em] text-foreground/85">
                  {STORY.meta.narrativeTag}
                </p>
              </motion.div>

              <dl className="grid grid-cols-2 gap-4 py-2 sm:grid-cols-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Product
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium text-foreground">
                    {STORY.meta.product}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Role
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium text-foreground">
                    {STORY.meta.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Timeline
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium text-foreground">
                    {STORY.meta.timeline}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Surfaces
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium text-foreground">
                    {STORY.meta.surfaces}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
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
                    className="rounded-[8px] border border-border bg-surface p-4 transition-colors hover:border-foreground/25"
                  >
                    <p className="font-sans text-[24px] font-medium tracking-[-0.02em] text-foreground sm:text-[26px]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-foreground/90">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.45] text-muted-foreground">
                      {stat.detail}
                    </p>
                  </motion.div>
                ))}
              </div>

              <StudioScreenshotButton
                shot={STORY.heroImage}
                onOpen={openBySrc}
                priority
                badge="Redesigned Workspace"
              />
            </section>

            {/* S — SITUATION (THE PROBLEM FIRST) */}
            <MotionRevealBlock
              id="situation"
              className="mt-16 space-y-7 pt-2"
            >
              <div className="max-w-[66ch] space-y-2">
                <StarBadge label={STORY.situation.label} />
                <h2 className="font-sans text-[23px] font-medium tracking-[-0.02em] text-foreground">
                  {STORY.situation.heading}
                </h2>
                <p className="text-[14.5px] leading-[1.64] text-muted-foreground">
                  {STORY.situation.lead}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {STORY.situation.problems.map((p) => (
                  <motion.div
                    key={p.code}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-[8px] border border-border bg-surface p-4 transition-colors hover:border-foreground/25"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                      Problem {p.code}
                    </p>
                    <h3 className="mt-1 font-sans text-[14.5px] font-medium text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-muted-foreground">
                      {p.detail}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Interactive step-by-step simulator: V1 (6 screens) vs Redesigned (3 stages) */}
              <div className="space-y-2">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                  Interactive Flow Walkthrough · Toggle V1 vs. Redesign
                </p>
                <InteractiveFlowSimulator
                  theme="studio"
                  onOpenLightbox={openBySrc}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {STORY.situation.originalScreens.map((item) => (
                  <div key={item.step} className="space-y-2">
                    <StudioScreenshotButton
                      shot={item.screenshot}
                      onOpen={openBySrc}
                      badge={`V1 · ${item.step} ${item.label}`}
                      compact
                    />
                    <p className="text-[12.5px] leading-[1.5] text-muted-foreground">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </MotionRevealBlock>

            {/* T — TASK (DESIGN GOAL) */}
            <MotionRevealBlock
              id="task"
              className="mt-16 space-y-6 pt-2"
            >
              <div className="max-w-[66ch] space-y-2">
                <StarBadge label={STORY.task.label} />
                <h2 className="font-sans text-[23px] font-medium tracking-[-0.02em] text-foreground">
                  {STORY.task.heading}
                </h2>
                <p className="text-[14.5px] leading-[1.64] text-muted-foreground">
                  {STORY.task.lead}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {STORY.task.productScreens.map((screen) => (
                  <div key={screen.src} className="space-y-1.5">
                    <StudioScreenshotButton shot={screen} onOpen={openBySrc} />
                    <h3 className="font-sans text-[14.5px] font-medium text-foreground">
                      {screen.title}
                    </h3>
                  </div>
                ))}
              </div>
            </MotionRevealBlock>

            {/* A — ACTION (EXPLORATIONS, REJECTED FLOWS & INTERACTIVE SPLIT DIFF) */}
            <MotionRevealBlock
              id="action"
              className="mt-16 space-y-10 pt-2"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-[60ch] space-y-2">
                    <StarBadge label={STORY.action.label} />
                    <h2 className="font-sans text-[23px] font-medium tracking-[-0.02em] text-foreground">
                      {STORY.action.explorationsHeading}
                    </h2>
                    <p className="text-[14.5px] leading-[1.64] text-muted-foreground">
                      {STORY.action.explorationsLead}
                    </p>
                  </div>

                  {/* Interactive Filter Pills */}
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
                          className={`rounded-[4px] border px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer ${
                            active
                              ? "border-foreground bg-foreground text-background"
                              : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                          }`}
                        >
                          {tab.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <figure className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      playInterfaceSound("tick")
                      openBySrc(STORY.action.boardScreenshot.src)
                    }}
                    className="mx-auto block w-full max-w-[829px] cursor-zoom-in overflow-hidden rounded-[8px] border border-border bg-[#6F6F6F] p-2 sm:p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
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
                  <figcaption className="font-mono text-[11px] leading-[1.45] text-muted-foreground">
                    {STORY.action.boardScreenshot.caption} Click any strip below to zoom.
                  </figcaption>
                </figure>

                <motion.div
                  layout
                  className="space-y-5"
                >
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
                          className="block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-border bg-[#6F6F6F] p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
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
                            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                              {opt.code}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-foreground">
                              {opt.status}
                            </span>
                          </div>
                          <h3 className="font-sans text-[15px] font-medium text-foreground">
                            {opt.name}
                          </h3>
                          <p className="text-[13px] leading-[1.55] text-muted-foreground">
                            {opt.detail}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Interactive Drag-Split & Side-by-Side Before/After Deck */}
              <div className="space-y-5 pt-4">
                <div className="max-w-[66ch] space-y-1.5">
                  <h3 className="font-sans text-[21px] font-medium tracking-[-0.015em] text-foreground">
                    {STORY.action.comparisonsHeading}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-muted-foreground">
                    {STORY.action.comparisonsLead}
                  </p>
                </div>

                <InteractiveBeforeAfterDeck
                  comparisons={STORY.action.comparisons}
                  theme="studio"
                  onOpenLightbox={openBySrc}
                />
              </div>
            </MotionRevealBlock>

            {/* R — RESULT (IMPACT & SHIPPED PRODUCT + INTERACTIVE RECALL SIMULATOR) */}
            <MotionRevealBlock
              id="result"
              className="mt-16 space-y-8 pb-8 pt-2"
            >
              <div className="space-y-6">
                <div className="max-w-[66ch] space-y-2">
                  <StarBadge label={STORY.result.label} />
                  <h2 className="font-sans text-[23px] font-medium tracking-[-0.02em] text-foreground">
                    {STORY.result.heading}
                  </h2>
                  <p className="text-[14.5px] leading-[1.64] text-muted-foreground">
                    {STORY.result.lead}
                  </p>
                </div>

                <div className="overflow-x-auto rounded-[8px] border border-border">
                  <table className="w-full min-w-[600px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-border bg-surface">
                        <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          Dimension
                        </th>
                        <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          Before (V1)
                        </th>
                        <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          After (Redesigned)
                        </th>
                        <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                          Impact
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-[13px] leading-[1.5]">
                      {STORY.result.verifiedReductions.map((row) => (
                        <tr
                          key={row.dimension}
                          className="transition-colors hover:bg-surface/60"
                        >
                          <td className="px-4 py-3 font-medium text-foreground">
                            {row.dimension}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {row.before}
                          </td>
                          <td className="px-4 py-3 font-medium text-foreground">
                            {row.after}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {row.effect}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-1.5 pt-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Tracked Conversion Signals
                  </p>
                  <p className="max-w-[66ch] text-[13px] leading-[1.55] text-muted-foreground">
                    {STORY.result.conversionNarrative}
                  </p>
                  <div className="pt-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {STORY.result.metricsTracked.map((metric, idx) => (
                      <span
                        key={metric}
                        className="font-mono text-[11px] text-foreground"
                      >
                        {idx > 0 ? "/ " : ""}{metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Live Memory Toggle Simulator */}
              <InteractiveRecallPlayground theme="studio" />

              {/* Shipped live product proof */}
              <div className="space-y-8 pt-4">
                <h3 className="font-sans text-[20px] font-medium tracking-[-0.015em] text-foreground">
                  {STORY.result.shippedHeading}
                </h3>

                {STORY.result.shippedBlocks.map((block) => (
                  <div key={block.code} className="space-y-3.5">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                        {block.code}
                      </p>
                      <h4 className="mt-1 font-sans text-[16.5px] font-medium text-foreground">
                        {block.title}
                      </h4>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {block.pair.map((shot) => (
                        <StudioScreenshotButton
                          key={shot.src}
                          shot={shot}
                          onOpen={openBySrc}
                        />
                      ))}
                    </div>

                    {"listScreenshot" in block && block.listScreenshot ? (
                      <StudioScreenshotButton
                        shot={block.listScreenshot}
                        onOpen={openBySrc}
                      />
                    ) : null}
                  </div>
                ))}
              </div>

              {/* Takeaways & Close */}
              <div className="space-y-6 pt-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  {STORY.learnings.map((item) => (
                    <motion.div
                      key={item.title}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18 }}
                      className="rounded-[8px] border border-border bg-surface p-4"
                    >
                      <h3 className="font-sans text-[14.5px] font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.55] text-muted-foreground">
                        {item.copy}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="max-w-[66ch] space-y-3 pt-2">
                  <h3 className="font-sans text-[22px] font-medium tracking-[-0.02em] text-foreground">
                    {STORY.outcome.heading}
                  </h3>
                  <blockquote className="font-sans text-[18px] font-medium leading-[1.45] text-foreground sm:text-[20px]">
                    “{STORY.outcome.closingLine}”
                  </blockquote>
                  <p className="text-[14px] leading-[1.6] text-muted-foreground">
                    {STORY.outcome.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={STORY.meta.prototypeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-[4px] bg-foreground px-4 text-[12.5px] font-medium text-background transition-opacity hover:opacity-90"
                  >
                    <span>Explore Vity Prototype</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href={STORY.meta.liveProductUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-border bg-surface px-4 text-[12.5px] font-medium text-foreground transition-colors hover:border-foreground/30"
                  >
                    <span>Open Live Product</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </MotionRevealBlock>
          </article>
        </main>

        {/* Editorial Footer */}
        <footer className="mx-auto mt-16 flex w-full max-w-[880px] flex-wrap items-center justify-between gap-4 px-6 py-8">
          <Link
            href="/#projects"
            className="text-[12.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to portfolio
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {PROFILE.email}
          </a>
        </footer>

        <LightboxModal
          items={galleryImages}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      </div>
    </MotionConfig>
  )
}
