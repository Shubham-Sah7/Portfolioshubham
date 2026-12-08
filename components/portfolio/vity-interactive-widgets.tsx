"use client"

import * as React from "react"
import Image from "next/image"
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion"
import {
  ArrowLeftRight,
  Check,
  Columns2,
  Maximize2,
} from "lucide-react"

import { playInterfaceSound } from "@/lib/interface-sounds"
import type {
  VityComparisonItem,
  VityScreenshot,
} from "@/lib/vity-case-study-data"
import { cn } from "@/lib/utils"

export type CaseStudyTheme = "studio" | "classic"

export const VITY_EASE = [0.22, 1, 0.36, 1] as const

/* -------------------------------------------------------------------------- */
/*  ScrollProgressBar — Subtle 1.5px STAR reading indicator                   */
/* -------------------------------------------------------------------------- */
export function StarScrollProgress({ theme }: { theme: CaseStudyTheme }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left",
        theme === "classic" ? "bg-orange-600" : "bg-foreground"
      )}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*  StarChapterNav — Smooth quick-jump pills across Overview / S / T / A / R   */
/* -------------------------------------------------------------------------- */
const STAR_CHAPTERS = [
  { id: "overview", short: "Overview", mobile: "Intro" },
  { id: "situation", short: "S · Problem", mobile: "Problem" },
  { id: "task", short: "T · Task", mobile: "Task" },
  { id: "action", short: "A · Action", mobile: "Action" },
  { id: "result", short: "R · Result", mobile: "Result" },
] as const

export function StarChapterNav({ theme }: { theme: CaseStudyTheme }) {
  const [activeId, setActiveId] = React.useState<string>("overview")

  React.useEffect(() => {
    const observers: IntersectionObserver[] = []
    STAR_CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id)
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const jumpTo = (id: string) => {
    playInterfaceSound("tick")
    setActiveId(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <nav
      aria-label="STAR case study sections"
      className={cn(
        "flex items-center gap-1 overflow-x-auto rounded-[6px] border p-1",
        theme === "classic"
          ? "classic-case-study border-zinc-200 bg-white font-['geistPixel']"
          : "studio-case-study border-border bg-surface font-sans"
      )}
    >
      {STAR_CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            className={cn(
              "relative shrink-0 rounded-[4px] px-2.5 py-1 font-mono text-[10px] transition-colors sm:px-3 sm:text-[10.5px]",
              isActive
                ? theme === "classic"
                  ? "text-white"
                  : "text-background"
                : theme === "classic"
                  ? "text-zinc-600 hover:text-zinc-950"
                  : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`star-nav-pill-${theme}`}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className={cn(
                  "absolute inset-0 rounded-[4px]",
                  theme === "classic" ? "bg-zinc-950" : "bg-foreground"
                )}
              />
            )}
            <span className="relative z-10 sm:hidden">{chapter.mobile}</span>
            <span className="relative z-10 hidden sm:inline">{chapter.short}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/*  MotionRevealBlock — Smooth entrance choreography                           */
/* -------------------------------------------------------------------------- */
export function MotionRevealBlock({
  children,
  className,
  id,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  id?: string
  delay?: number
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: VITY_EASE }}
      className={cn("scroll-mt-24", className)}
    >
      {children}
    </motion.section>
  )
}

/* -------------------------------------------------------------------------- */
/*  InteractiveFlowCompare — Step through V1 (6 screens) vs Redesigned (3)     */
/* -------------------------------------------------------------------------- */
const INTERACTIVE_FLOW_DATA = {
  v1: {
    badge: "Original V1",
    stepCountLabel: "6 screens · 9 sidebar links · 2 data gates",
    steps: [
      {
        label: "01 Login",
        metrics: { friction: "High", distractors: "4 competing blocks" },
        note: "Preview cards, 3 checkboxes, Google card & FAQ accordion on screen zero.",
        src: "/images/projects/vity/original/01-welcome.jpg",
        width: 1024,
        height: 639,
      },
      {
        label: "02 OAuth",
        metrics: { friction: "Medium", distractors: "Sidebar loads immediately" },
        note: "Google account selection dropped directly into full navigation shell.",
        src: "/images/projects/vity/original/02-google-auth.png",
        width: 1024,
        height: 514,
      },
      {
        label: "03 Path",
        metrics: { friction: "High", distractors: "9 sidebar tabs + warning" },
        note: "Extension vs. API jargon surrounded by empty tabs and an error banner.",
        src: "/images/projects/vity/original/03-onboarding-path.jpg",
        width: 1024,
        height: 613,
      },
      {
        label: "04 AI Apps",
        metrics: { friction: "High", distractors: "Keep browser tabs open" },
        note: "Multi-tab ingestion notice before explaining memory privacy.",
        src: "/images/projects/vity/original/04-connect-apps.jpg",
        width: 1024,
        height: 625,
      },
      {
        label: "05 Tools Gate",
        metrics: { friction: "Critical drop-off", distractors: "Inbox & Calendar gate" },
        note: "Asked for Chrome, X, Gmail & Calendar access ahead of first recall.",
        src: "/images/projects/vity/original/05-context-tools.jpg",
        width: 1024,
        height: 830,
      },
      {
        label: "06 Credits",
        metrics: { friction: "Dead end", distractors: "Referral box, no prompt" },
        note: "Ended on 400 credits & referral input—forcing manual dashboard hunt.",
        src: "/images/projects/vity/original/06-completion.jpg",
        width: 1024,
        height: 865,
      },
    ],
  },
  redesign: {
    badge: "Redesigned Vity",
    stepCountLabel: "3 core stages · 0 sidebar noise · instant prompt",
    steps: [
      {
        label: "Entry · Where AI",
        metrics: { friction: "Low", distractors: "0 sidebar links" },
        note: "Clean workflow choice ('Browser & desktop' vs 'App or agent')—zero tabs.",
        src: "/images/projects/vity/redesign/redesign-02-where-ai.png",
        width: 2880,
        height: 1800,
      },
      {
        label: "Stage 1 · Connect",
        metrics: { friction: "Low", distractors: "Preview + plain consent" },
        note: "Shows memory injection bar in Claude first, then optional AI import with Skip.",
        src: "/images/projects/vity/redesign/redesign-04-connect-llms.png",
        width: 2880,
        height: 1800,
      },
      {
        label: "Stage 2 · Profile",
        metrics: { friction: "Zero blocking", distractors: "Live fact stream" },
        note: "Real-time LEARNED FACTS populate visibly with background continuation.",
        src: "/images/projects/vity/redesign/redesign-05-build-memory.png",
        width: 2880,
        height: 1800,
      },
      {
        label: "Stage 3 · Use It",
        metrics: { friction: "Immediate win", distractors: "1-click ChatGPT & Playground" },
        note: "Launchpad delivers copyable starter prompt and live sandbox right away.",
        src: "/images/projects/vity/redesign/redesign-06-everywhere.png",
        width: 2880,
        height: 1800,
      },
    ],
  },
} as const

export function InteractiveFlowSimulator({
  theme,
  onOpenLightbox,
}: {
  theme: CaseStudyTheme
  onOpenLightbox: (src: string) => void
}) {
  const [mode, setMode] = React.useState<"v1" | "redesign">("v1")
  const [stepIdx, setStepIdx] = React.useState(0)

  const currentFlow = INTERACTIVE_FLOW_DATA[mode]
  const safeStepIdx = Math.min(stepIdx, currentFlow.steps.length - 1)
  const activeStep = currentFlow.steps[safeStepIdx]

  const switchMode = (nextMode: "v1" | "redesign") => {
    playInterfaceSound("tick")
    setMode(nextMode)
    setStepIdx(0)
  }

  return (
    <div
      className={cn(
        "space-y-5",
        theme === "classic"
          ? "classic-case-study font-['geistPixel']"
          : "studio-case-study font-sans"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Compare V1 vs Redesigned onboarding"
          className="flex flex-wrap gap-2"
        >
          {(["v1", "redesign"] as const).map((key) => {
            const active = mode === key
            const label =
              key === "v1"
                ? "Original V1 (6 screens)"
                : "Redesigned (3 stages)"
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(key)}
                className={cn(
                  "rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer",
                  active
                    ? theme === "classic"
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-foreground bg-foreground text-background"
                    : theme === "classic"
                      ? "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                      : "border-border bg-surface text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                )}
              >
                {label}
              </button>
            )
          })}
        </div>

        <span
          className={cn(
            "font-mono text-[11px]",
            theme === "classic" ? "text-zinc-500" : "text-muted-foreground"
          )}
        >
          {currentFlow.stepCountLabel}
        </span>
      </div>

      {/* Step selector buttons */}
      <div className="flex flex-wrap gap-1.5">
        {currentFlow.steps.map((s, idx) => {
          const isSelected = idx === safeStepIdx
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                setStepIdx(idx)
              }}
              className={cn(
                "rounded-[4px] border px-2.5 py-1 font-mono text-[11px] transition-all",
                isSelected
                  ? theme === "classic"
                    ? "border-orange-600 bg-orange-600 text-white"
                    : "border-foreground bg-foreground text-background"
                  : theme === "classic"
                    ? "border-zinc-200 bg-[#FAF9F5] text-zinc-700 hover:border-zinc-400"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              {s.label}
            </button>
          )
        })}
      </div>

      {/* Animated step screen + live friction meter */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${safeStepIdx}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: VITY_EASE }}
          className="grid items-center gap-5 md:grid-cols-[1.35fr_1fr]"
        >
          <div
            className={cn(
              "relative overflow-hidden rounded-[6px] border border-border",
              mode === "v1" && safeStepIdx >= 2 ? "bg-white" : "bg-[#121212]"
            )}
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(activeStep.src)}
              className="group block w-full cursor-zoom-in text-left focus-visible:outline-none"
            >
              <Image
                src={activeStep.src}
                alt={activeStep.label}
                width={activeStep.width}
                height={activeStep.height}
                unoptimized
                className="aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover:scale-[1.012]"
              />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-[4px] bg-zinc-950 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="size-3" />
                Zoom
              </span>
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px]">
              <span
                className={cn(
                  mode === "v1"
                    ? theme === "classic"
                      ? "text-zinc-600"
                      : "text-muted-foreground"
                    : theme === "classic"
                      ? "font-medium text-zinc-950"
                      : "font-medium text-foreground"
                )}
              >
                Friction: {activeStep.metrics.friction}
              </span>
              <span className="text-muted-foreground">·</span>
              <span
                className={cn(
                  theme === "classic"
                    ? "text-zinc-600"
                    : "text-muted-foreground"
                )}
              >
                {activeStep.metrics.distractors}
              </span>
            </div>

            <h4
              className={cn(
                "text-lg font-medium tracking-tight",
                theme === "classic" ? "font-normal text-zinc-950" : "text-foreground"
              )}
              style={
                theme === "classic"
                  ? { fontFamily: "SatishSans, sans-serif" }
                  : undefined
              }
            >
              {activeStep.label}
            </h4>

            <p
              className={cn(
                "text-sm leading-relaxed",
                theme === "classic" ? "text-zinc-600" : "text-muted-foreground"
              )}
            >
              {activeStep.note}
            </p>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  playInterfaceSound("tick")
                  setStepIdx((prev) =>
                    prev < currentFlow.steps.length - 1 ? prev + 1 : 0
                  )
                }}
                className={cn(
                  "rounded-[4px] px-3 py-1.5 text-[11px] font-medium transition-opacity hover:opacity-90",
                  theme === "classic"
                    ? "bg-zinc-950 text-white"
                    : "bg-foreground text-background"
                )}
              >
                Next step →
              </button>
              <button
                type="button"
                onClick={() =>
                  switchMode(mode === "v1" ? "redesign" : "v1")
                }
                className={cn(
                  "rounded-[4px] border px-3 py-1.5 text-[11px] transition-colors",
                  theme === "classic"
                    ? "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                Switch to {mode === "v1" ? "Redesigned" : "Original V1"}
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  InteractiveBeforeAfterStage — Draggable split slider + Side-by-Side toggle */
/* -------------------------------------------------------------------------- */
export function InteractiveBeforeAfterDeck({
  comparisons,
  theme,
  onOpenLightbox,
}: {
  comparisons: readonly VityComparisonItem[]
  theme: CaseStudyTheme
  onOpenLightbox: (src: string) => void
}) {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const [viewMode, setViewMode] = React.useState<"split" | "side">("split")
  const [splitPct, setSplitPct] = React.useState(52)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const draggingRef = React.useRef(false)

  const active = comparisons[selectedIdx]

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplitPct(Math.max(8, Math.min(92, Math.round(pct))))
  }

  return (
    <div
      className={cn(
        "space-y-5",
        theme === "classic"
          ? "classic-case-study font-['geistPixel']"
          : "studio-case-study font-sans"
      )}
    >
      {/* Comparison tabs (01..05) + Split/Side mode toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {comparisons.map((cmp, idx) => {
            const isActive = idx === selectedIdx
            const shortTitle = cmp.title.split(" · ")[0]
            return (
              <button
                key={cmp.number}
                type="button"
                onClick={() => {
                  playInterfaceSound("tick")
                  setSelectedIdx(idx)
                }}
                className={cn(
                  "rounded-[4px] border px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer",
                  isActive
                    ? theme === "classic"
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-foreground bg-foreground text-background"
                    : theme === "classic"
                      ? "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                      : "border-border bg-surface text-muted-foreground hover:text-foreground"
                )}
              >
                {cmp.number}. {shortTitle}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              playInterfaceSound("tick")
              setViewMode("split")
            }}
            className={cn(
              "inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer",
              viewMode === "split"
                ? theme === "classic"
                  ? "border-zinc-950 bg-white text-zinc-950"
                  : "border-foreground/40 bg-surface text-foreground"
                : theme === "classic"
                  ? "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                  : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <ArrowLeftRight className="size-3" />
            Drag Split
          </button>
          <button
            type="button"
            onClick={() => {
              playInterfaceSound("tick")
              setViewMode("side")
            }}
            className={cn(
              "inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer",
              viewMode === "side"
                ? theme === "classic"
                  ? "border-zinc-950 bg-white text-zinc-950"
                  : "border-foreground/40 bg-surface text-foreground"
                : theme === "classic"
                  ? "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                  : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <Columns2 className="size-3" />
            Side by Side
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${active.number}-${viewMode}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4
              className={cn(
                "text-base font-medium tracking-tight sm:text-lg",
                theme === "classic" ? "font-normal text-zinc-950" : "text-foreground"
              )}
              style={
                theme === "classic"
                  ? { fontFamily: "SatishSans, sans-serif" }
                  : undefined
              }
            >
              {active.number}. {active.title}
            </h4>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onOpenLightbox(active.before.src)}
                className={cn(
                  "rounded-[4px] border px-2.5 py-1 font-mono text-[10.5px] transition-colors",
                  theme === "classic"
                    ? "border-zinc-200 text-zinc-600 hover:text-zinc-950"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                Zoom Before
              </button>
              <button
                type="button"
                onClick={() => onOpenLightbox(active.after.src)}
                className={cn(
                  "rounded-[4px] border px-2.5 py-1 font-mono text-[10.5px] transition-colors",
                  theme === "classic"
                    ? "border-zinc-200 text-zinc-600 hover:text-zinc-950"
                    : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                Zoom After
              </button>
            </div>
          </div>

          {viewMode === "split" ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                <span>Before · Original V1</span>
                <span>After · Redesign</span>
              </div>
              <div
                ref={stageRef}
                role="slider"
                aria-label="Before and after curtain comparison"
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={splitPct}
                tabIndex={0}
                onPointerDown={(e) => {
                  draggingRef.current = true
                  e.currentTarget.setPointerCapture(e.pointerId)
                  updateFromClientX(e.clientX)
                }}
                onPointerMove={(e) => {
                  if (draggingRef.current) updateFromClientX(e.clientX)
                }}
                onPointerUp={() => {
                  draggingRef.current = false
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    setSplitPct((v) => Math.max(8, v - 5))
                  } else if (e.key === "ArrowRight") {
                    setSplitPct((v) => Math.min(92, v + 5))
                  }
                }}
                className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[6px] border border-border bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
              >
                {/* Redesigned (Right / Base Layer) */}
                <Image
                  src={active.after.src}
                  alt={active.after.alt}
                  width={active.after.width}
                  height={active.after.height}
                  unoptimized
                  className="pointer-events-none h-full w-full object-contain"
                />

                {/* Original (Left / Clipped Layer) */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 overflow-hidden",
                    active.number === "01" || active.number === "06"
                      ? "bg-[#0B0B0C]"
                      : "bg-white"
                  )}
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <Image
                    src={active.before.src}
                    alt={active.before.alt}
                    width={active.before.width}
                    height={active.before.height}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Drag Divider Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-white"
                  style={{ left: `${splitPct}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[4px] border border-zinc-300 bg-zinc-950 text-white">
                    <ArrowLeftRight className="size-4" />
                  </div>
                </div>
              </div>
              <p className="font-mono text-[10.5px] text-muted-foreground">
                Drag slider left/right (or use arrow keys) to reveal V1 vs. Redesigned Vity.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  Before · Original
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(active.before.src)}
                  className={cn(
                    "block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-border",
                    active.number === "01" || active.number === "06"
                      ? "bg-[#0B0B0C]"
                      : "bg-white"
                  )}
                >
                  <Image
                    src={active.before.src}
                    alt={active.before.alt}
                    width={active.before.width}
                    height={active.before.height}
                    unoptimized
                    className="aspect-[16/10] w-full object-contain"
                  />
                </button>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  After · Redesigned
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(active.after.src)}
                  className="block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-border bg-[#121212]"
                >
                  <Image
                    src={active.after.src}
                    alt={active.after.alt}
                    width={active.after.width}
                    height={active.after.height}
                    unoptimized
                    className="aspect-[16/10] w-full object-contain"
                  />
                </button>
              </div>
            </div>
          )}

          {/* Problem vs Conversion Fix row */}
          <div className="grid gap-4 pt-3 md:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                Problem
              </p>
              <p
                className={cn(
                  "mt-1 text-[13px] leading-[1.55]",
                  theme === "classic" ? "text-zinc-600" : "text-muted-foreground"
                )}
              >
                {active.friction}
              </p>
            </div>
            <div>
              <p
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.08em]",
                  theme === "classic" ? "text-orange-600" : "text-foreground/80"
                )}
              >
                Conversion Fix
              </p>
              <p
                className={cn(
                  "mt-1 text-[13px] font-medium leading-[1.55]",
                  theme === "classic" ? "text-zinc-900" : "text-foreground"
                )}
              >
                {active.conversionWin}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  InteractiveRecallDemo — Toggle live memory chips to feel Vity in chat      */
/* -------------------------------------------------------------------------- */
const DEMO_MEMORIES = [
  {
    id: "role",
    tag: "Core Identity",
    text: "Product Designer at Maximem simplifying AI workflows",
  },
  {
    id: "stack",
    tag: "Design System",
    text: "Next.js 16, Tailwind, minimal monochrome UI, zero hype copy",
  },
  {
    id: "goal",
    tag: "Current Focus",
    text: "Improve onboarding completion by cutting early permission gates",
  },
] as const

export function InteractiveRecallPlayground({ theme }: { theme: CaseStudyTheme }) {
  const [selected, setSelected] = React.useState<string[]>(["role", "goal"])

  const toggleMemory = (id: string) => {
    playInterfaceSound("tick")
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const hasRole = selected.includes("role")
  const hasStack = selected.includes("stack")
  const hasGoal = selected.includes("goal")

  return (
    <div
      className={cn(
        "space-y-4",
        theme === "classic"
          ? "classic-case-study font-['geistPixel']"
          : "studio-case-study font-sans"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Interactive Simulator · Toggle Memories in Chat
        </span>
        <span
          className={cn(
            "font-mono text-[10.5px]",
            theme === "classic" ? "text-zinc-600" : "text-muted-foreground"
          )}
        >
          Using {selected.length} {selected.length === 1 ? "memory" : "memories"}
        </span>
      </div>

      {/* Toggleable memory chips */}
      <div className="flex flex-wrap gap-2">
        {DEMO_MEMORIES.map((mem) => {
          const active = selected.includes(mem.id)
          return (
            <button
              key={mem.id}
              type="button"
              onClick={() => toggleMemory(mem.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-left text-[11px] font-medium transition-all cursor-pointer",
                active
                  ? theme === "classic"
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-foreground bg-foreground text-background"
                  : theme === "classic"
                    ? "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
              )}
            >
              <Check
                className={cn(
                  "size-3 transition-opacity",
                  active ? "opacity-100" : "opacity-25"
                )}
              />
              <span>{mem.tag}</span>
            </button>
          )
        })}
      </div>

      {/* Live simulated prompt & adaptive answer */}
      <div
        className={cn(
          "space-y-3 rounded-[8px] border p-4 sm:p-5",
          theme === "classic"
            ? "border-zinc-200 bg-white"
            : "border-border bg-surface"
        )}
      >
        <div className="flex items-center justify-between font-mono text-[10.5px] text-muted-foreground">
          <span>Prompt: “Draft an onboarding critique for my new project.”</span>
          <span>Live preview</span>
        </div>

        <motion.p
          key={selected.join("-")}
          initial={{ opacity: 0.45, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: VITY_EASE }}
          className={cn(
            "text-[13.5px] leading-[1.6]",
            theme === "classic" ? "text-zinc-800" : "text-foreground/90"
          )}
        >
          {selected.length === 0 ? (
            "Generic reply (0 memories attached): “Please tell me what product you're building, who your users are, and your design system constraints first so I can tailor the feedback.”"
          ) : (
            <>
              <strong>With Vity context: </strong>
              {hasRole
                ? "For Maximem Vity's first-run workflow, "
                : "For your AI product onboarding, "}
              {hasGoal
                ? "deferring high-trust Inbox/Calendar asks until after Stage 2 cuts early signup drop-off while building recall confidence. "
                : "keep setup focused on a single primary action before exposing workspace chrome. "}
              {hasStack
                ? "In Next.js + Tailwind, keep surfaces monochrome with direct micro-copy and an interactive recall check before the dashboard."
                : "Pair this with a runnable starter prompt so users feel immediate value."}
            </>
          )}
        </motion.p>
      </div>
    </div>
  )
}
