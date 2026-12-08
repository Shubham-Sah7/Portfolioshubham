"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react"
import {
  VITY_EASE,
  type CaseStudyTheme,
} from "@/components/portfolio/vity-interactive-widgets"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { ZUMLO_CASE_STUDY, type ZumloScreen } from "@/lib/zumlo-case-study-data"

interface WidgetBaseProps {
  theme: CaseStudyTheme
  onOpenLightbox: (src: string) => void
}

const BREATH_PHASES = [
  { label: "Breath In", hint: "Slow belly inhale", scale: 1.12 },
  { label: "Hold Softly", hint: "Drop shoulders", scale: 1.12 },
  { label: "Breath Out", hint: "Long gentle exhale", scale: 0.78 },
  { label: "Rest", hint: "Notice stillness", scale: 0.78 },
] as const

const JOURNAL_PROMPTS = [
  "What quietly took care of you today?",
  "What can wait until tomorrow morning?",
  "One weight you are ready to put down right now:",
  "A small moment that brought even 5% calm:",
] as const

function ScreenZoomTile({
  screen,
  theme,
  badge,
  badgeTone = "neutral",
  onOpenLightbox,
  compact = false,
}: {
  screen: ZumloScreen
  theme: CaseStudyTheme
  badge?: string
  badgeTone?: "previous" | "mid" | "final" | "neutral"
  onOpenLightbox: (src: string) => void
  compact?: boolean
}) {
  const isClassic = theme === "classic"
  const labelColor =
    badgeTone === "final"
      ? isClassic
        ? "text-[#063F50]"
        : "text-foreground"
      : isClassic
        ? "text-[#6E675C]"
        : "text-muted-foreground"

  return (
    <div
      className={`flex flex-col ${
        isClassic
          ? "classic-case-study font-['geistPixel']"
          : "studio-case-study font-sans"
      }`}
    >
      {badge && (
        <div className="mb-2.5 text-center">
          <span
            className={`font-mono text-[10px] tracking-[0.1em] uppercase ${labelColor}`}
          >
            {badge}
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          playInterfaceSound("tick")
          onOpenLightbox(screen.src)
        }}
        aria-label={`Inspect ${screen.title}`}
        className={`group relative mx-auto aspect-[375/812] ${
          compact ? "w-[170px] sm:w-[185px]" : "w-[190px] sm:w-[210px]"
        } overflow-hidden rounded-[6px] border p-1.5 transition-transform hover:scale-[1.015] cursor-zoom-in ${
          isClassic
            ? "border-[#E5E2D9] bg-white"
            : "border-border bg-card"
        }`}
      >
        <img
          src={screen.src}
          width={screen.width}
          height={screen.height}
          alt={screen.alt}
          className="h-full w-full rounded-[4px] object-contain"
        />
        <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-[4px] bg-zinc-950 px-2 py-0.5 font-mono text-[9.5px] text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-2.5 w-2.5" /> Zoom
        </span>
      </button>

      <div className="mt-3 space-y-1 text-center">
        <div
          className={`text-xs ${
            isClassic ? "font-['geistPixel'] font-normal text-[#141414]" : "font-medium text-foreground"
          }`}
        >
          {screen.title}
        </div>
        <p
          className={`text-[11px] leading-relaxed ${
            isClassic ? "font-['geistPixel'] text-[#625E56]" : "text-muted-foreground"
          }`}
        >
          {screen.caption}
        </p>
      </div>
    </div>
  )
}

export function InteractiveProcessEvolution({
  theme,
  onOpenLightbox,
}: WidgetBaseProps) {
  const comparisons = ZUMLO_CASE_STUDY.process.comparisons
  const [activeId, setActiveId] = useState<(typeof comparisons)[number]["id"]>(
    comparisons[0].id,
  )
  const current = comparisons.find((c) => c.id === activeId) ?? comparisons[0]
  const isClassic = theme === "classic"

  return (
    <div className={`space-y-6 ${isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"}`}>
      {/* 4-Stage Design Process Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ZUMLO_CASE_STUDY.process.processTimeline.map((item) => (
          <div
            key={item.step}
            className={`rounded-[6px] border p-4 ${
              isClassic
                ? "border-[#EAE7DF] bg-white"
                : "border-border bg-card"
            }`}
          >
            <div
              className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                isClassic ? "text-[#C25E00]" : "text-muted-foreground"
              }`}
            >
              Phase {item.step}
            </div>
            <h4
              className={`mt-1.5 text-sm ${
                isClassic ? "font-['SatishSans'] font-normal text-[#141414]" : "font-medium text-foreground"
              }`}
            >
              {item.phase}
            </h4>
            <p
              className={`mt-1.5 text-xs leading-relaxed ${
                isClassic ? "font-['geistPixel'] text-[#625E56]" : "text-muted-foreground"
              }`}
            >
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Before -> After Evolution (Flat Canvas) */}
      <div
        className={`space-y-6 ${
          isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
        }`}
      >
        <div
          role="tablist"
          aria-label="Zumlo Design Iteration Selector"
          className="flex flex-wrap gap-2"
        >
          {comparisons.map((item) => {
            const isActive = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playInterfaceSound("tick")
                  setActiveId(item.id)
                }}
                className={`relative rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  isActive
                    ? isClassic
                      ? "border-[#141414] bg-white text-[#141414]"
                      : "border-foreground/40 bg-card text-foreground"
                    : isClassic
                      ? "border-[#E6E2D8] text-[#666] hover:border-[#C25E00] hover:text-[#141414]"
                      : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                <span className="relative z-10">{item.tabLabel}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: VITY_EASE }}
            className="mt-6 space-y-6"
          >
            <div className="space-y-2">
              <span
                className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                  isClassic ? "text-[#C25E00]" : "text-muted-foreground"
                }`}
              >
                {current.eyebrow}
              </span>
              <h4
                className={`text-xl font-medium tracking-tight sm:text-2xl ${
                  isClassic
                    ? "font-['SatishSans'] font-normal text-[#141414]"
                    : "font-sans text-foreground"
                }`}
              >
                {current.title}
              </h4>
            </div>

            {/* Problem vs Design Shift Callout */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div
                className={`rounded-[6px] border p-4 ${
                  isClassic
                    ? "border-[#ECE8DF] bg-[#FAF9F5]"
                    : "border-border bg-background"
                }`}
              >
                <div
                  className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                    isClassic ? "text-[#7A756B]" : "text-muted-foreground"
                  }`}
                >
                  What Failed in Previous UI
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isClassic ? "font-['geistPixel'] text-[#444]" : "text-muted-foreground"
                  }`}
                >
                  {current.problemSummary}
                </p>
              </div>

              <div
                className={`rounded-[6px] border p-4 ${
                  isClassic
                    ? "border-[#C8DEC9] bg-[#EFF6F0]"
                    : "border-border bg-background"
                }`}
              >
                <div
                  className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                    isClassic ? "text-[#063F50]" : "text-foreground"
                  }`}
                >
                  How Final v2 Solved It
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isClassic ? "font-['geistPixel'] text-[#141414]" : "text-foreground"
                  }`}
                >
                  {current.solutionSummary}
                </p>
              </div>
            </div>

            {/* 3-Stage Side-by-Side Uncropped Screens */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <ScreenZoomTile
                screen={current.previousScreen}
                theme={theme}
                badge={current.previousLabel}
                badgeTone="previous"
                onOpenLightbox={onOpenLightbox}
                compact
              />
              {current.explorationScreen && (
                <ScreenZoomTile
                  screen={current.explorationScreen}
                  theme={theme}
                  badge={current.explorationLabel ?? "Iteration"}
                  badgeTone="mid"
                  onOpenLightbox={onOpenLightbox}
                  compact
                />
              )}
              <ScreenZoomTile
                screen={current.finalScreen}
                theme={theme}
                badge={current.finalLabel}
                badgeTone="final"
                onOpenLightbox={onOpenLightbox}
                compact
              />
            </div>

            {/* Concrete Changes List */}
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                    isClassic ? "text-[#7A756B]" : "text-muted-foreground"
                  }`}
                >
                  Previous v1 Friction
                </span>
                <ul className="mt-2 space-y-1.5">
                  {current.previousNotes.map((n) => (
                    <li
                      key={n}
                      className={`text-xs ${
                        isClassic ? "font-['geistPixel'] text-[#625E56]" : "text-muted-foreground"
                      }`}
                    >
                      &minus; {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                    isClassic ? "text-[#1E6E52]" : "text-foreground"
                  }`}
                >
                  Shipped Improvements
                </span>
                <ul className="mt-2 space-y-1.5">
                  {current.finalNotes.map((n) => (
                    <li
                      key={n}
                      className={`text-xs ${
                        isClassic ? "font-['geistPixel'] font-normal text-[#141414]" : "font-medium text-foreground"
                      }`}
                    >
                      + {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function InteractiveMoodSpectrum({ theme, onOpenLightbox }: WidgetBaseProps) {
  const moods = ZUMLO_CASE_STUDY.action.moods
  const [activeId, setActiveId] = useState<(typeof moods)[number]["id"]>(moods[0].id)
  const activeMood = moods.find((m) => m.id === activeId) ?? moods[0]
  const isClassic = theme === "classic"

  return (
    <div
      className={`space-y-5 ${
        isClassic
          ? "classic-case-study font-['geistPixel']"
          : "studio-case-study font-sans"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span
            className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
              isClassic ? "text-[#C25E00]" : "text-muted-foreground"
            }`}
          >
            Interactive Affective Check-in
          </span>
          <p
            className={`mt-1 text-xs ${
              isClassic ? "font-['geistPixel'] text-[#666]" : "text-muted-foreground"
            }`}
          >
            Tap any state below to preview how UI substrate and contrast adapt without numeric scoring.
          </p>
        </div>
        <span
          className={`font-mono text-[11px] ${
            isClassic ? "text-[#555]" : "text-muted-foreground"
          }`}
        >
          {activeMood.bg}
        </span>
      </div>

      {/* Mood Tabs */}
      <div
        role="tablist"
        aria-label="Mood Spectrum Selector"
        className="flex flex-wrap gap-2"
      >
        {moods.map((mood) => {
          const isActive = mood.id === activeId
          return (
            <button
              key={mood.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                playInterfaceSound("tick")
                setActiveId(mood.id)
              }}
              className={`relative flex items-center gap-2 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? isClassic
                    ? "border-[#141414] bg-white text-[#141414]"
                    : "border-foreground/40 bg-card text-foreground"
                  : isClassic
                    ? "border-[#E6E2D8] text-[#6E6E6E] hover:border-[#C25E00] hover:text-[#1F1F1F]"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <span
                className="relative z-10 h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: mood.bg }}
              />
              <span className="relative z-10">{mood.label}</span>
            </button>
          )
        })}
      </div>

      {/* Active Mood Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMood.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: VITY_EASE }}
          className="mt-5 grid grid-cols-1 items-center gap-5 md:grid-cols-12"
        >
          <div className="md:col-span-7">
            <div
              className="flex flex-col justify-between rounded-[8px] border border-black/10 p-6 sm:p-7 transition-colors"
              style={{ backgroundColor: activeMood.bg, color: activeMood.text }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em]">
                  <span>Affective State</span>
                  <span>1-Tap Entry</span>
                </div>
                <h4 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
                  {activeMood.label}
                </h4>
                <p className="mt-3 max-w-md text-sm leading-relaxed">
                  {activeMood.desc}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em]">
                  Canvas: {activeMood.bg} &middot; Ink: {activeMood.text}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playInterfaceSound("tick")
                    onOpenLightbox(activeMood.image.src)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-current px-3 py-1 text-[11px] font-medium cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                  Inspect Screen
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                onOpenLightbox(activeMood.image.src)
              }}
              aria-label={`Open ${activeMood.label} UI screen in lightbox`}
              className="group relative aspect-[375/812] w-[200px] sm:w-[220px] overflow-hidden rounded-[8px] border border-black/10 p-2 transition-transform hover:scale-[1.015] cursor-zoom-in"
              style={{ backgroundColor: activeMood.bg }}
            >
              <img
                src={activeMood.image.src}
                width={activeMood.image.width}
                height={activeMood.image.height}
                alt={activeMood.image.alt}
                className="h-full w-full rounded-[6px] object-contain"
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[4px] bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-2.5 w-2.5" /> Zoom
              </span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function InteractiveJournalStudio({ theme, onOpenLightbox }: WidgetBaseProps) {
  const screens = ZUMLO_CASE_STUDY.action.journalScreens
  const [activeId, setActiveId] = useState<(typeof screens)[number]["id"]>(screens[0].id)
  const [promptIndex, setPromptIndex] = useState(0)
  const current = screens.find((s) => s.id === activeId) ?? screens[0]
  const isClassic = theme === "classic"

  return (
    <div
      className={`space-y-5 ${
        isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
            isClassic ? "text-[#C25E00]" : "text-muted-foreground"
          }`}
        >
          Journal Theme &amp; Entry Explorer
        </span>
        <span
          className={`font-mono text-[10px] ${
            isClassic ? "text-[#666]" : "text-muted-foreground"
          }`}
        >
          Canvas: {current.canvasHex}
        </span>
      </div>

      {/* Mode Tabs */}
      <div
        role="tablist"
        aria-label="Journaling screen modes"
        className="flex flex-wrap gap-2"
      >
        {screens.map((item) => {
          const active = item.id === activeId
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                playInterfaceSound("tick")
                setActiveId(item.id)
              }}
              className={`relative flex items-center gap-2 rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                active
                  ? isClassic
                    ? "border-[#141414] bg-white text-[#141414]"
                    : "border-foreground/40 bg-card text-foreground"
                  : isClassic
                    ? "border-[#E6E2D8] text-[#666] hover:border-[#C25E00] hover:text-[#141414]"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <span
                className="relative z-10 h-2 w-2 rounded-full"
                style={{ backgroundColor: item.canvasHex }}
              />
              <span className="relative z-10">{item.tabLabel}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: VITY_EASE }}
          className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12"
        >
          {/* Left: Details + Live Prompt Shuffle Playground */}
          <div className="md:col-span-7 space-y-4">
            <span
              className={`block font-mono text-[10px] tracking-[0.12em] uppercase ${
                isClassic ? "text-[#C25E00]" : "text-muted-foreground"
              }`}
            >
              {current.tag}
            </span>

            <h4
              className={`text-xl sm:text-2xl font-medium tracking-tight ${
                isClassic
                  ? "font-['SatishSans'] font-normal text-[#141414]"
                  : "font-sans text-foreground"
              }`}
            >
              {current.title}
            </h4>

            <p
              className={`text-sm leading-relaxed ${
                isClassic ? "font-['geistPixel'] text-[#524F48]" : "text-muted-foreground"
              }`}
            >
              {current.detail}
            </p>

            {/* Live Prompt Shuffle Simulator */}
            <div
              className="rounded-[8px] border border-black/10 p-5 transition-colors"
              style={{ backgroundColor: current.canvasHex, color: current.inkHex }}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em]">
                <span>Live Prompt Preview</span>
                <span>Voice + AI Assist Ready</span>
              </div>
              <p className="mt-3 text-lg font-medium italic leading-snug">
                “{JOURNAL_PROMPTS[promptIndex]}”
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playInterfaceSound("tick")
                    setPromptIndex((prev) => (prev + 1) % JOURNAL_PROMPTS.length)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-current px-3 py-1 text-[11px] font-medium cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> New Prompt
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playInterfaceSound("tick")
                    onOpenLightbox(current.screen.src)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-current px-3 py-1 text-[11px] font-medium cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" /> Zoom UI Screen
                </button>
              </div>
            </div>
          </div>

          {/* Right: Uncropped Journal UI */}
          <div className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                onOpenLightbox(current.screen.src)
              }}
              aria-label={`Inspect ${current.screen.title}`}
              className={`group relative aspect-[375/812] w-[205px] sm:w-[225px] overflow-hidden rounded-[8px] border p-2 transition-transform hover:scale-[1.015] cursor-zoom-in ${
                isClassic
                  ? "border-[#E4E0D6] bg-[#FAF9F5]"
                  : "border-border bg-background"
              }`}
            >
              <img
                src={current.screen.src}
                width={current.screen.width}
                height={current.screen.height}
                alt={current.screen.alt}
                className="h-full w-full rounded-[6px] object-contain"
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[4px] bg-zinc-950 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-2.5 w-2.5" /> Expand
              </span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function InteractiveActivitySuite({ theme, onOpenLightbox }: WidgetBaseProps) {
  const activities = ZUMLO_CASE_STUDY.action.activityScreens
  const [activeIndex, setActiveIndex] = useState(0)
  const current = activities[activeIndex] ?? activities[0]
  const isClassic = theme === "classic"

  const stepTo = (idx: number) => {
    playInterfaceSound("tick")
    setActiveIndex((idx + activities.length) % activities.length)
  }

  return (
    <div
      className={`space-y-6 ${
        isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
      }`}
    >
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Zumlo Activity and Habit Screens"
        className="flex flex-wrap gap-2"
      >
        {activities.map((item, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => stepTo(idx)}
              className={`relative rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                isActive
                  ? isClassic
                    ? "border-[#141414] bg-white text-[#141414]"
                    : "border-foreground/40 bg-card text-foreground"
                  : isClassic
                    ? "border-[#E6E2D8] text-[#666] hover:border-[#C25E00] hover:text-[#141414]"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <span className="relative z-10">{item.tabLabel}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: VITY_EASE }}
          className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12"
        >
          {/* Left: Portrait Uncropped Activity/Habit Screen */}
          <div className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                onOpenLightbox(current.screen.src)
              }}
              aria-label={`Inspect ${current.screen.title}`}
              className={`group relative aspect-[375/812] w-[205px] sm:w-[225px] overflow-hidden rounded-[8px] border p-2 transition-transform hover:scale-[1.015] cursor-zoom-in ${
                isClassic
                  ? "border-[#E4E0D6] bg-[#FAF9F5]"
                  : "border-border bg-background"
              }`}
            >
              <img
                src={current.screen.src}
                width={current.screen.width}
                height={current.screen.height}
                alt={current.screen.alt}
                className="h-full w-full rounded-[6px] object-contain"
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[4px] bg-zinc-950 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-2.5 w-2.5" /> Expand
              </span>
            </button>
          </div>

          {/* Right: Structured Metadata & Explanation */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                  isClassic ? "text-[#063F50]" : "text-muted-foreground"
                }`}
              >
                {current.tag}
              </span>
              <span
                className={`font-mono text-[11px] ${
                  isClassic ? "text-[#777]" : "text-muted-foreground"
                }`}
              >
                {activeIndex + 1} / {activities.length}
              </span>
            </div>

            <h4
              className={`text-xl sm:text-2xl font-medium tracking-tight ${
                isClassic
                  ? "font-['SatishSans'] font-normal text-[#141414]"
                  : "font-sans text-foreground"
              }`}
            >
              {current.title}
            </h4>

            <p
              className={`text-sm leading-relaxed ${
                isClassic ? "font-['geistPixel'] text-[#524F48]" : "text-muted-foreground"
              }`}
            >
              {current.detail}
            </p>

            {/* UI Spec Readout */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 font-mono text-[11px]">
              {current.metaBadges.map((badge, idx) => (
                <span
                  key={badge}
                  className={isClassic ? "text-[#063F50]" : "text-foreground"}
                >
                  {idx > 0 ? "/ " : ""}{badge}
                </span>
              ))}
            </div>

            {/* Stepper Controls */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepTo(activeIndex - 1)}
                  className={`inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    isClassic
                      ? "border-[#E4E0D6] text-[#333] hover:border-[#C25E00]"
                      : "border-border text-foreground hover:bg-background"
                  }`}
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => stepTo(activeIndex + 1)}
                  className={`inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    isClassic
                      ? "border-[#E4E0D6] text-[#333] hover:border-[#C25E00]"
                      : "border-border text-foreground hover:bg-background"
                  }`}
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  playInterfaceSound("tick")
                  onOpenLightbox(current.screen.src)
                }}
                className={`font-mono text-[11px] underline underline-offset-4 cursor-pointer ${
                  isClassic
                    ? "text-[#C25E00] hover:text-[#141414]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Inspect {current.tabLabel} &rarr;
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function InteractiveCareFlowExplorer({ theme, onOpenLightbox }: WidgetBaseProps) {
  const steps = ZUMLO_CASE_STUDY.action.flowSteps
  const [activeIndex, setActiveIndex] = useState(0)
  const current = steps[activeIndex] ?? steps[0]
  const isClassic = theme === "classic"

  const goTo = (index: number) => {
    playInterfaceSound("tick")
    setActiveIndex((index + steps.length) % steps.length)
  }

  return (
    <div
      className={`space-y-6 ${
        isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
      }`}
    >
      <div
        role="tablist"
        aria-label="Zumlo Product Flows"
        className="flex flex-wrap gap-2"
      >
        {steps.map((step, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => goTo(idx)}
              className={`relative rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                isActive
                  ? isClassic
                    ? "border-[#141414] bg-white text-[#141414]"
                    : "border-foreground/40 bg-card text-foreground"
                  : isClassic
                    ? "border-[#E6E2D8] text-[#666] hover:border-[#C25E00] hover:text-[#141414]"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <span className="relative z-10">{step.tabLabel}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: VITY_EASE }}
          className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-12"
        >
          <div className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                onOpenLightbox(current.screen.src)
              }}
              aria-label={`Inspect ${current.screen.title}`}
              className={`group relative aspect-[375/812] w-[205px] sm:w-[225px] overflow-hidden rounded-[8px] border p-2 transition-transform hover:scale-[1.015] cursor-zoom-in ${
                isClassic
                  ? "border-[#E4E0D6] bg-[#FAF9F5]"
                  : "border-border bg-background"
              }`}
            >
              <img
                src={current.screen.src}
                width={current.screen.width}
                height={current.screen.height}
                alt={current.screen.alt}
                className="h-full w-full rounded-[6px] object-contain"
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[4px] bg-zinc-950 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-2.5 w-2.5" /> Expand
              </span>
            </button>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                  isClassic ? "text-[#C25E00]" : "text-muted-foreground"
                }`}
              >
                {current.tag}
              </span>
              <span
                className={`font-mono text-[11px] ${
                  isClassic ? "text-[#777]" : "text-muted-foreground"
                }`}
              >
                {activeIndex + 1} / {steps.length}
              </span>
            </div>

            <h4
              className={`text-xl sm:text-2xl font-medium tracking-tight ${
                isClassic
                  ? "font-['SatishSans'] font-normal text-[#1A1A1A]"
                  : "text-foreground"
              }`}
            >
              {current.title}
            </h4>

            <div
              className={`rounded-[6px] border p-4 ${
                isClassic
                  ? "border-[#ECE8DF] bg-[#FAF9F5]"
                  : "border-border bg-background"
              }`}
            >
              <div
                className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                  isClassic ? "text-[#7A756B]" : "text-muted-foreground"
                }`}
              >
                Design Decision
              </div>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isClassic ? "font-['geistPixel'] text-[#2A2A2A]" : "text-foreground"
                }`}
              >
                {current.decision}
              </p>
            </div>

            <div
              className={`rounded-[6px] border p-4 ${
                isClassic
                  ? "border-[#ECE8DF] bg-white"
                  : "border-border bg-background"
              }`}
            >
              <div
                className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                  isClassic ? "text-[#1E6E52]" : "text-muted-foreground"
                }`}
              >
                Why It Works
              </div>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isClassic ? "font-['geistPixel'] text-[#333]" : "text-muted-foreground"
                }`}
              >
                {current.whyItWorks}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  className={`inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    isClassic
                      ? "border-[#E4E0D6] text-[#333] hover:border-[#C25E00]"
                      : "border-border text-foreground hover:bg-background"
                  }`}
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Prev
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className={`inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    isClassic
                      ? "border-[#E4E0D6] text-[#333] hover:border-[#C25E00]"
                      : "border-border text-foreground hover:bg-background"
                  }`}
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  playInterfaceSound("tick")
                  onOpenLightbox(current.screen.src)
                }}
                className={`font-mono text-[11px] underline underline-offset-4 cursor-pointer ${
                  isClassic
                    ? "text-[#C25E00] hover:text-[#141414]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Zoom {current.tabLabel} &rarr;
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function InteractiveBreathingPacer({ theme, onOpenLightbox }: WidgetBaseProps) {
  const [running, setRunning] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [paceSeconds, setPaceSeconds] = useState<4 | 3>(4)
  const isClassic = theme === "classic"

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => (prev >= 29 ? 0 : prev + 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const phaseIndex = Math.floor(elapsedSeconds / paceSeconds) % BREATH_PHASES.length
  const phase = BREATH_PHASES[phaseIndex]
  const phaseRemaining = paceSeconds - (elapsedSeconds % paceSeconds)
  const remainingTotal = Math.max(0, 30 - elapsedSeconds)

  const breathScreen = ZUMLO_CASE_STUDY.result.systemHighlights[0]
  const soundScreen: ZumloScreen = {
    src: "/images/projects/zumlo/somatic-sound-528hz.png",
    width: 375,
    height: 836,
    alt: "Deep Resonance 528Hz Love Frequency sound therapy player",
    title: "528Hz Acoustic Player",
    caption: "Minimal sound therapy for immediate autonomic calm.",
  }

  return (
    <div
      className={`${
        isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
      }`}
    >
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                isClassic ? "text-[#1E6E52]" : "text-muted-foreground"
              }`}
            >
              Interactive 30s Somatic Reset
            </span>
            <div className="flex items-center gap-1.5">
              {([4, 3] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    playInterfaceSound("tick")
                    setPaceSeconds(sec)
                    setElapsedSeconds(0)
                  }}
                  className={`rounded-[4px] border px-2.5 py-0.5 font-mono text-[10px] transition-colors cursor-pointer ${
                    paceSeconds === sec
                      ? isClassic
                        ? "border-[#063F50] bg-[#063F50] text-white"
                        : "border-foreground bg-foreground text-background"
                      : isClassic
                        ? "border-[#E4E0D6] text-[#666]"
                        : "border-border text-muted-foreground"
                  }`}
                >
                  {sec}s cycle
                </button>
              ))}
            </div>
          </div>

          <div
            className="relative flex h-60 flex-col items-center justify-center overflow-hidden rounded-[8px] border border-black/10 p-6"
            style={{ backgroundColor: "#D0E5D5", color: "#063F50" }}
          >
            <motion.div
              animate={{
                scale: running ? phase.scale : 0.9,
              }}
              transition={{
                duration: running ? paceSeconds : 0.5,
                ease: "easeInOut",
              }}
              className="flex h-36 w-36 flex-col items-center justify-center rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, #FA9A46 0%, #4EA08B 58%, #063F50 100%)",
                color: "#FFFFFF",
              }}
            >
              <span className="text-sm font-semibold tracking-tight">
                {running ? phase.label : "30s Reset"}
              </span>
              <span className="mt-1 font-mono text-[11px]">
                {running ? `${phaseRemaining}s` : "Tap Start"}
              </span>
            </motion.div>

            <div className="mt-4 flex items-center gap-3 font-mono text-[11px]">
              <span>{running ? phase.hint : "Down-regulates immediately"}</span>
              <span>&middot;</span>
              <span>{remainingTotal}s left</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                setRunning((prev) => !prev)
              }}
              className={`inline-flex items-center gap-2 rounded-[4px] px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                isClassic
                  ? "bg-[#063F50] text-white hover:bg-[#043949]"
                  : "bg-foreground text-background hover:opacity-90"
              }`}
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause Pacer
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Start 30s Reset
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                playInterfaceSound("tick")
                setRunning(false)
                setElapsedSeconds(0)
              }}
              className={`inline-flex items-center gap-1.5 rounded-[4px] border px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                isClassic
                  ? "border-[#E4E0D6] text-[#444] hover:border-[#141414]"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
            <span
              className={`ml-auto font-mono text-[10px] ${
                isClassic ? "text-[#777]" : "text-muted-foreground"
              }`}
            >
              Paired with 528Hz audio
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          {[breathScreen, soundScreen].map((screen) => (
            <div key={screen.src} className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  playInterfaceSound("tick")
                  onOpenLightbox(screen.src)
                }}
                aria-label={`Inspect ${screen.title}`}
                className={`group relative block aspect-[375/812] w-full overflow-hidden rounded-[6px] border p-1.5 cursor-zoom-in ${
                  isClassic
                    ? "border-[#E5E2D9] bg-[#FAF9F5]"
                    : "border-border bg-background"
                }`}
              >
                <img
                  src={screen.src}
                  width={screen.width}
                  height={screen.height}
                  alt={screen.alt}
                  className="h-full w-full rounded-[4px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
              <p
                className={`font-mono text-[10px] leading-snug ${
                  isClassic ? "text-[#555]" : "text-muted-foreground"
                }`}
              >
                {screen.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function InteractiveDesignSystem({ theme }: { theme: CaseStudyTheme }) {
  const [activeTab, setActiveTab] = useState<"palette" | "typography" | "components">(
    "palette",
  )
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [surfaceMode, setSurfaceMode] = useState<"mint" | "teal" | "plum">("mint")
  const [completedDemo, setCompletedDemo] = useState(false)
  const isClassic = theme === "classic"

  const copyHex = (hex: string) => {
    playInterfaceSound("tick")
    setCopiedHex(hex)
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {})
    }
    window.setTimeout(() => setCopiedHex(null), 1500)
  }

  const demoSurface =
    surfaceMode === "mint"
      ? { bg: "#D0E5D5", ink: "#063F50", card: "#FFFFFF", ctaBg: "#715A7D", ctaInk: "#FFFFFF" }
      : surfaceMode === "teal"
        ? { bg: "#063F50", ink: "#FFFFFF", card: "#0D4E61", ctaBg: "#4EA08B", ctaInk: "#FFFFFF" }
        : { bg: "#715A7D", ink: "#FFFFFF", card: "#816A8E", ctaBg: "#FA9A46", ctaInk: "#1E1E1E" }

  return (
    <div
      className={`space-y-6 ${
        isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
      }`}
    >
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Zumlo Design System Sections"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            { id: "palette", label: "01. Color Tokens" },
            { id: "typography", label: "02. Type Scale" },
            { id: "components", label: "03. Components & Rules" },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                playInterfaceSound("tick")
                setActiveTab(tab.id)
              }}
              className={`relative rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                active
                  ? isClassic
                    ? "border-[#141414] bg-white text-[#141414]"
                    : "border-foreground/40 bg-card text-foreground"
                  : isClassic
                    ? "border-[#E6E2D8] text-[#666] hover:border-[#C25E00] hover:text-[#141414]"
                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "palette" && (
          <motion.div
            key="ds-palette"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: VITY_EASE }}
            className="mt-6 space-y-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ZUMLO_CASE_STUDY.designSystem.brandPalette.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => copyHex(swatch.hex)}
                  className={`flex items-center gap-3.5 rounded-[6px] border p-3.5 text-left transition-colors cursor-pointer ${
                    isClassic
                      ? "border-[#EAE7DF] bg-[#FAF9F5] hover:border-[#C25E00]"
                      : "border-border bg-background hover:border-foreground/40"
                  }`}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] font-mono text-[9px] font-semibold"
                    style={{ backgroundColor: swatch.hex, color: swatch.ink }}
                  >
                    Aa
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`truncate text-xs ${
                          isClassic ? "font-['geistPixel'] font-normal text-[#141414]" : "font-medium text-foreground"
                        }`}
                      >
                        {swatch.name}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                        {copiedHex === swatch.hex ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" /> Copied
                          </>
                        ) : (
                          <>
                            {swatch.hex} <Copy className="h-2.5 w-2.5" />
                          </>
                        )}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        isClassic ? "font-['geistPixel'] text-[#625E56]" : "text-muted-foreground"
                      }`}
                    >
                      {swatch.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "typography" && (
          <motion.div
            key="ds-typography"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: VITY_EASE }}
            className="mt-6 space-y-3"
          >
            {ZUMLO_CASE_STUDY.designSystem.typeScale.map((t, idx) => (
              <div
                key={t.level}
                className={`flex flex-col justify-between gap-2 rounded-[6px] border p-4 sm:flex-row sm:items-center ${
                  isClassic
                    ? "border-[#EAE7DF] bg-[#FAF9F5]"
                    : "border-border bg-background"
                }`}
              >
                <div className="space-y-1">
                  <div
                    className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                      isClassic ? "text-[#C25E00]" : "text-muted-foreground"
                    }`}
                  >
                    {t.level}
                  </div>
                  <div
                    className={
                      idx === 0
                        ? "text-xl font-semibold tracking-tight"
                        : idx === 1
                          ? "text-lg font-medium"
                          : idx === 2
                            ? "text-base italic"
                            : "font-mono text-xs"
                    }
                  >
                    {t.sample}
                  </div>
                </div>
                <span
                  className={`shrink-0 font-mono text-[11px] ${
                    isClassic ? "text-[#625E56]" : "text-muted-foreground"
                  }`}
                >
                  {t.spec}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === "components" && (
          <motion.div
            key="ds-components"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: VITY_EASE }}
            className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12"
          >
            {/* Interactive Live Component Specimen */}
            <div
              className="lg:col-span-7 flex flex-col justify-between rounded-[8px] border border-black/10 p-5 transition-colors"
              style={{ backgroundColor: demoSurface.bg, color: demoSurface.ink }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em]">
                  Live Surface Theme Test
                </span>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: "mint", label: "Mint" },
                      { id: "teal", label: "Teal" },
                      { id: "plum", label: "Plum" },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        playInterfaceSound("tick")
                        setSurfaceMode(mode.id)
                      }}
                      className={`rounded-[4px] border border-current px-2.5 py-0.5 font-mono text-[10px] cursor-pointer ${
                        surfaceMode === mode.id ? "font-semibold" : ""
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="my-5 rounded-[8px] p-4"
                style={{
                  backgroundColor: demoSurface.card,
                  color: surfaceMode === "mint" ? "#063F50" : "#FFFFFF",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold">Morning Breathing</div>
                    <div className="mt-0.5 text-xs">06:05 AM &middot; Daily &middot; 5 mins</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playInterfaceSound("tick")
                      setCompletedDemo((prev) => !prev)
                    }}
                    className="rounded-[4px] px-3 py-1 text-[11px] font-medium transition-transform active:scale-95 cursor-pointer"
                    style={{
                      backgroundColor: completedDemo ? "#4EA08B" : "#FA9A46",
                      color: completedDemo ? "#FFFFFF" : "#1E1E1E",
                    }}
                  >
                    {completedDemo ? "Completed" : "Not-Started"}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playInterfaceSound("tick")
                    setCompletedDemo((prev) => !prev)
                  }}
                  className="rounded-[4px] px-5 py-2.5 text-xs font-medium cursor-pointer"
                  style={{ backgroundColor: demoSurface.ctaBg, color: demoSurface.ctaInk }}
                >
                  Start 30s Reset
                </button>
                <span className="font-mono text-[11px]">
                  44pt+ Tap Target
                </span>
              </div>
            </div>

            {/* System Constraints List */}
            <div className="lg:col-span-5 space-y-2.5">
              {ZUMLO_CASE_STUDY.designSystem.layoutRules.map((rule) => (
                <div
                  key={rule.token}
                  className={`rounded-[6px] border p-3.5 ${
                    isClassic
                      ? "border-[#EAE7DF] bg-[#FAF9F5]"
                      : "border-border bg-background"
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] tracking-[0.08em] uppercase ${
                      isClassic ? "text-[#C25E00]" : "text-muted-foreground"
                    }`}
                  >
                    {rule.token}
                  </div>
                  <div
                    className={`mt-1 text-xs ${
                      isClassic ? "font-['geistPixel'] font-normal text-[#141414]" : "font-medium text-foreground"
                    }`}
                  >
                    {rule.value}
                  </div>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      isClassic ? "font-['geistPixel'] text-[#625E56]" : "text-muted-foreground"
                    }`}
                  >
                    {rule.note}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function InteractiveImpactMetrics({ theme }: { theme: CaseStudyTheme }) {
  const [view, setView] = useState<"deltas" | "outcomes">("deltas")
  const [compareState, setCompareState] = useState<"after" | "before">("after")
  const isClassic = theme === "classic"
  const { uiDeltas, behavioralImpacts } = ZUMLO_CASE_STUDY.result.impactScorecard

  return (
    <div
      className={`space-y-5 ${
        isClassic ? "classic-case-study font-['geistPixel']" : "studio-case-study font-sans"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Zumlo Design Impact Views"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              { id: "deltas", label: "01. UI & Friction Deltas" },
              { id: "outcomes", label: "02. UX Outcomes & KPIs" },
            ] as const
          ).map((tab) => {
            const active = view === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playInterfaceSound("tick")
                  setView(tab.id)
                }}
                className={`relative rounded-[4px] border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  active
                    ? isClassic
                      ? "border-[#141414] bg-white text-[#141414]"
                      : "border-foreground/40 bg-card text-foreground"
                    : isClassic
                      ? "border-[#E6E2D8] text-[#666] hover:border-[#C25E00] hover:text-[#141414]"
                      : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {view === "deltas" && (
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "after", label: "Show Final v2 Load" },
                { id: "before", label: "Compare Previous v1" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  playInterfaceSound("tick")
                  setCompareState(btn.id)
                }}
                className={`rounded-[4px] border px-3 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
                  compareState === btn.id
                    ? isClassic
                      ? "border-[#063F50] bg-[#063F50] text-white"
                      : "border-foreground bg-foreground text-background"
                    : isClassic
                      ? "border-[#E4E0D6] text-[#555] hover:border-[#063F50]"
                      : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {view === "deltas" ? (
          <motion.div
            key="impact-deltas"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: VITY_EASE }}
            className="space-y-4"
          >
            {uiDeltas.map((item) => {
              const targetPct =
                compareState === "before" ? item.beforePct : item.afterPct
              return (
                <div
                  key={item.id}
                  className={`rounded-[6px] border p-4 ${
                    isClassic
                      ? "border-[#EAE7DF] bg-[#FAF9F5]"
                      : "border-border bg-background"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`text-sm ${
                          isClassic
                            ? "font-['geistPixel'] font-normal text-[#141414]"
                            : "font-medium text-foreground"
                        }`}
                      >
                        {item.metric}
                      </span>
                      <span
                        className={`font-mono text-[10.5px] uppercase ${
                          isClassic ? "text-[#1E6E52]" : "text-foreground"
                        }`}
                      >
                        [{item.deltaBadge}]
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span
                        className={
                          compareState === "before"
                            ? isClassic
                              ? "text-[#141414]"
                              : "text-foreground"
                            : isClassic
                              ? "text-[#8A8378] line-through"
                              : "text-muted-foreground line-through"
                        }
                      >
                        {item.beforeValue}
                      </span>
                      <span>&rarr;</span>
                      <span
                        className={
                          compareState === "after"
                            ? isClassic
                              ? "text-[#063F50]"
                              : "text-foreground"
                            : isClassic
                              ? "text-[#666]"
                              : "text-muted-foreground"
                        }
                      >
                        {item.afterValue}
                      </span>
                    </div>
                  </div>

                  {/* Visual Friction Bar */}
                  <div
                    className={`mt-3 h-2 w-full overflow-hidden rounded-full ${
                      isClassic ? "bg-[#E6E2D8]" : "bg-secondary"
                    }`}
                  >
                    <motion.div
                      initial={false}
                      animate={{ width: `${targetPct}%` }}
                      transition={{ duration: 0.45, ease: VITY_EASE }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor:
                          compareState === "before" ? "#715A7D" : "#4EA08B",
                      }}
                    />
                  </div>

                  <p
                    className={`mt-2.5 text-xs leading-relaxed ${
                      isClassic
                        ? "font-['geistPixel'] text-[#5A564E]"
                        : "text-muted-foreground"
                    }`}
                  >
                    {item.impact}
                  </p>
                </div>
              )
            })}
          </motion.div>
        ) : (
          <motion.div
            key="impact-outcomes"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: VITY_EASE }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {behavioralImpacts.map((row) => (
              <div
                key={row.pillar}
                className={`rounded-[6px] border p-4 space-y-2.5 ${
                  isClassic
                    ? "border-[#EAE7DF] bg-[#FAF9F5]"
                    : "border-border bg-background"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] tracking-[0.1em] uppercase ${
                    isClassic ? "text-[#C25E00]" : "text-muted-foreground"
                  }`}
                >
                  {row.pillar}
                </span>
                <div
                  className={`text-sm ${
                    isClassic
                      ? "font-['geistPixel'] font-normal text-[#141414]"
                      : "font-medium text-foreground"
                  }`}
                >
                  {row.improved}
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isClassic
                      ? "font-['geistPixel'] text-[#5A564E]"
                      : "text-muted-foreground"
                  }`}
                >
                  {row.userImpact}
                </p>
                <div
                  className={`pt-1 font-mono text-[10.5px] ${
                    isClassic ? "text-[#063F50]" : "text-foreground"
                  }`}
                >
                  Tracked KPI: {row.kpi}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
