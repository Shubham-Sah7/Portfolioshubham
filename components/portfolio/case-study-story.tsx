"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import {
  VITY_EASE,
  type CaseStudyTheme,
} from "@/components/portfolio/vity-interactive-widgets"
import {
  DESIGNER_LOOK,
  type CaseStudyStoryData,
  type StoryLook,
  type StoryMood,
} from "@/lib/case-study-story"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { cn } from "@/lib/utils"

/* ------------------------------ Pixel person ------------------------------ */

const HEAD = [
  "...HHHHHH...",
  "..HHHHHHHH..",
  "..HHHHHHHH..",
  "..HSSSSSSH..",
]
const FACE: Record<StoryMood, string[]> = {
  happy: ["..SESSSSES..", "..SSMSSMSS..", "..SSSMMSSS..", "...SSSSSS..."],
  neutral: ["..SESSSSES..", "..SSSSSSSS..", "..SSSMMSSS..", "...SSSSSS..."],
  // Eyes and mouth sit one pixel lower: looking down
  sad: ["..SSSSSSSS..", "..SESSSSES..", "..SSSSSSSS..", "...SSMMSS..."],
}
const BODY = [
  "..TTTTTTTT..",
  ".TTTTTTTTTT.",
  ".STTTTTTTTS.",
  ".STTTTTTTTS.",
  "..TTTTTTTT..",
]
const LEGS = {
  stand: ["..PPP..PPP..", "..PPP..PPP..", "..BBB..BBB.."],
  stepA: ["..PPPPPPPP..", ".PPP....PPP.", ".BB.....BBB."],
  stepB: ["...PPPPPP...", "....PPPP....", "....BBBB...."],
}
const COLS = 12
const ROWS = 16

function PixelPerson({
  look,
  mood,
  walking = false,
  flip = false,
  scale = 5,
}: {
  look: StoryLook
  mood: StoryMood
  walking?: boolean
  flip?: boolean
  scale?: number
}) {
  const [step, setStep] = React.useState(false)

  React.useEffect(() => {
    if (!walking) return
    const id = window.setInterval(() => setStep((v) => !v), 130)
    return () => window.clearInterval(id)
  }, [walking])

  const legs = walking ? (step ? LEGS.stepA : LEGS.stepB) : LEGS.stand
  const rows = [...HEAD, ...FACE[mood], ...BODY, ...legs]
  const colour: Record<string, string> = {
    H: look.hair,
    S: look.skin,
    E: "#1E1E1E",
    M: "#8C3B2E",
    T: look.top,
    P: look.pants,
    B: "#2B2B30",
  }

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${COLS} ${ROWS}`}
      width={COLS * scale}
      height={ROWS * scale}
      shapeRendering="crispEdges"
      className="block overflow-visible"
      style={{
        transform: `scaleX(${flip ? -1 : 1}) translateY(${walking && step ? -2 : 0}px)`,
        // Sticker outline keeps the figure readable over any page content
        filter:
          "drop-shadow(1.5px 0 0 #fff) drop-shadow(-1.5px 0 0 #fff) drop-shadow(0 1.5px 0 #fff) drop-shadow(0 -1.5px 0 #fff) drop-shadow(0 2px 3px rgb(0 0 0 / 0.35))",
      }}
    >
      {rows.flatMap((row, y) =>
        [...row].map((key, x) =>
          key === "." ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={colour[key]} />
          )
        )
      )}
      {look.extras.map(([x, y, key]) => (
        <rect key={`e-${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={look[key]} />
      ))}
    </svg>
  )
}

/* ------------------------------- Story mode ------------------------------- */

const SKIN = {
  studio: {
    root: "studio-root studio-case-study !bg-transparent font-sans",
    card: "border-border bg-background text-foreground",
    muted: "text-muted-foreground",
    primary: "bg-foreground text-background",
    quiet: "text-muted-foreground hover:text-foreground",
    option: "border-border hover:border-foreground/40",
    line: "bg-foreground/25",
    done: "bg-foreground",
  },
  classic: {
    root: "classic-case-study",
    card: "border-zinc-200 bg-white text-zinc-950",
    muted: "text-zinc-500",
    primary: "bg-zinc-950 text-white",
    quiet: "text-zinc-500 hover:text-zinc-950",
    option: "border-zinc-200 hover:border-zinc-400",
    line: "bg-zinc-300",
    done: "bg-orange-600",
  },
} as const

const WALK_MS = 900
const EDGE = 16
const BUBBLE_MAX = 380
/** Room kept free on the right for the Classic / Studio switch */
const SWITCH_SPACE = 236

type Phase = "idle" | "choose" | "walk"

function headingOf(id: string): HTMLElement | null {
  const section = document.getElementById(id)
  return section?.querySelector<HTMLElement>("h1, h2") ?? section
}

export function CaseStudyStory({
  theme,
  story,
  paused = false,
}: {
  theme: CaseStudyTheme
  story: CaseStudyStoryData
  /** Hide while something else, such as the image viewer, owns the screen */
  paused?: boolean
}) {
  const k = SKIN[theme]
  const reduceMotion = useReducedMotion()
  const { personas, stops } = story

  const [phase, setPhase] = React.useState<Phase>("idle")
  const [who, setWho] = React.useState(0)
  const [pos, setPos] = React.useState({ stop: 0, reply: false })
  const [walking, setWalking] = React.useState(false)
  const [flip, setFlip] = React.useState(false)
  const [width, setWidth] = React.useState(0)

  const posRef = React.useRef(pos)
  const scrollLock = React.useRef(0)
  const walkTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    const measure = () => setWidth(document.documentElement.clientWidth)
    measure()
    window.addEventListener("resize", measure)
    return () => {
      window.removeEventListener("resize", measure)
      window.clearTimeout(walkTimer.current)
    }
  }, [])

  const moveTo = React.useCallback(
    (stop: number, reply: boolean) => {
      const prev = posRef.current
      if (stop !== prev.stop) {
        setFlip(stop < prev.stop)
        if (!reduceMotion) {
          setWalking(true)
          window.clearTimeout(walkTimer.current)
          walkTimer.current = window.setTimeout(() => setWalking(false), WALK_MS)
        }
      }
      posRef.current = { stop, reply }
      setPos({ stop, reply })
    },
    [reduceMotion]
  )

  const scrollToStop = React.useCallback(
    (stop: number) => {
      const el = headingOf(stops[stop].id)
      if (!el) return
      scrollLock.current = Date.now() + 1500
      window.scrollTo({
        top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 150),
        behavior: reduceMotion ? "auto" : "smooth",
      })
    },
    [reduceMotion, stops]
  )

  const start = (index: number) => {
    playInterfaceSound("sparkle")
    setWho(index)
    setPhase("walk")
    moveTo(0, false)
    scrollToStop(0)
  }

  const stopStory = React.useCallback(() => {
    playInterfaceSound("modalClose")
    setPhase("idle")
  }, [])

  const next = React.useCallback(() => {
    const { stop, reply } = posRef.current
    if (!reply) {
      playInterfaceSound("droplet")
      moveTo(stop, true)
    } else if (stop < stops.length - 1) {
      playInterfaceSound("tick")
      moveTo(stop + 1, false)
      scrollToStop(stop + 1)
    } else {
      stopStory()
    }
  }, [moveTo, scrollToStop, stopStory, stops.length])

  const back = React.useCallback(() => {
    const { stop, reply } = posRef.current
    if (!reply && stop === 0) return
    playInterfaceSound("tick")
    if (reply) {
      moveTo(stop, false)
    } else {
      moveTo(stop - 1, true)
      scrollToStop(stop - 1)
    }
  }, [moveTo, scrollToStop])

  // Arrow keys and presentation clickers
  React.useEffect(() => {
    if (phase === "idle" || paused) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return
      if (
        e.target instanceof Element &&
        e.target.closest(
          "input, textarea, select, [contenteditable=true], [role=slider], [role=region][tabindex]"
        )
      )
        return
      if (e.key === "Escape") stopStory()
      else if (phase !== "walk") return
      else if (e.key === "ArrowRight" || e.key === "PageDown") next()
      else if (e.key === "ArrowLeft" || e.key === "PageUp") back()
      else if (["1", "2", "3"].includes(e.key)) setWho(Number(e.key) - 1)
      else return
      e.preventDefault()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [phase, paused, next, back, stopStory])

  // Scrolling by hand takes the character along
  React.useEffect(() => {
    if (phase !== "walk") return
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (Date.now() < scrollLock.current) return
        const line = window.innerHeight * 0.45
        let current = 0
        stops.forEach((s, i) => {
          const top = document.getElementById(s.id)?.getBoundingClientRect().top
          if (top !== undefined && top <= line) current = i
        })
        if (current !== posRef.current.stop) moveTo(current, false)
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [phase, moveTo, stops])

  if (width === 0 || paused) return null

  const small = width < 640
  const scale = small ? 4 : 5
  const personWidth = COLS * scale
  const personHeight = ROWS * scale
  const persona = personas[who]

  if (phase !== "walk") {
    return createPortal(
      <div className={cn(k.root, "fixed left-4 z-[10010] sm:bottom-6 sm:left-6", phase === "choose" ? "bottom-20" : "bottom-5")}>
        <AnimatePresence mode="wait" initial={false}>
          {phase === "idle" ? (
            <motion.button
              key="open"
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: VITY_EASE }}
              onClick={() => {
                playInterfaceSound("modalOpen")
                setPhase("choose")
              }}
              className="flex cursor-pointer items-end gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
            >
              <PixelPerson look={personas[0].look} mood="neutral" scale={small ? 3 : 4} />
              <span className={cn(k.card, "mb-3 rounded-[10px] rounded-bl-[2px] border px-3 py-2 text-left text-[12px] leading-[1.35] shadow-sm")}>
                Walk with a user
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="choose"
              role="group"
              aria-label="Choose who walks through the case study"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: VITY_EASE }}
              className={cn(k.card, "w-[min(400px,calc(100vw-32px))] space-y-3 rounded-[10px] border p-4 shadow-lg")}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[15px] font-medium">Who should walk through {story.product}?</p>
                  <p className={cn("mt-0.5 text-[12px] leading-[1.5]", k.muted)}>
                    They say what they feel. The designer answers.
                  </p>
                </div>
                <button type="button" aria-label="Close" onClick={stopStory} className={cn("-mr-1 -mt-1 cursor-pointer p-1.5", k.quiet)}>
                  <X className="size-4" />
                </button>
              </div>
              <div className="grid gap-2">
                {personas.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    autoFocus={i === 0}
                    onClick={() => start(i)}
                    className={cn("flex cursor-pointer items-center gap-4 rounded-[8px] border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current", k.option)}
                  >
                    <PixelPerson look={p.look} mood="neutral" scale={3} />
                    <span>
                      <span className="block text-[13.5px] font-medium">{p.name}</span>
                      <span className={cn("block text-[12px]", k.muted)}>{p.hint}</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className={cn("text-[11px] leading-[1.5]", k.muted)}>
                Lines are written from the personas, not interview quotes. Use the arrow keys or a clicker.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>,
      document.body
    )
  }

  const stop = stops[pos.stop]
  const last = pos.stop === stops.length - 1
  const trackEnd = Math.max(
    EDGE + personWidth,
    width - SWITCH_SPACE - personWidth * 2
  )
  const x = EDGE + (trackEnd - EDGE) * (pos.stop / (stops.length - 1))
  const speakerX = pos.reply ? x + personWidth + 6 : x
  const bubbleWidth = Math.min(BUBBLE_MAX, width - EDGE * 2)
  const bubbleX = Math.min(
    Math.max(speakerX - 28, EDGE),
    width - bubbleWidth - EDGE
  )
  const tailX = Math.min(
    Math.max(speakerX + personWidth / 2 - bubbleX - 6, 14),
    bubbleWidth - 26
  )
  const glide = reduceMotion
    ? { duration: 0 }
    : { duration: WALK_MS / 1000, ease: "easeInOut" as const }
  const mood: StoryMood = pos.reply && stop.mood === "sad" ? "neutral" : stop.mood

  // Portaled because page wrappers with transforms would trap `fixed`
  return createPortal(
    <div
      role="group"
      aria-label={`${story.product} story, told by ${persona.name}`}
      className={cn(k.root, "pointer-events-none fixed inset-x-0 bottom-0 z-[10010]")}
      style={{ height: personHeight + 20 }}
    >
      {/* Path: one mark per chapter */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 h-px"
        style={{ left: EDGE, width: trackEnd - EDGE + personWidth * 2 }}
      >
        <div className={cn("absolute inset-0", k.line)} />
        <motion.div
          className={cn("absolute inset-y-0 left-0", k.done)}
          initial={false}
          animate={{ width: x - EDGE + personWidth / 2 }}
          transition={glide}
        />
      </div>

      {/* The user */}
      <motion.div
        className="absolute bottom-3 left-0"
        initial={false}
        animate={{ x }}
        transition={glide}
      >
        <PixelPerson look={persona.look} mood={mood} walking={walking} flip={flip} scale={scale} />
      </motion.div>

      {/* The designer steps in to answer */}
      <AnimatePresence>
        {pos.reply ? (
          <motion.div
            key="designer"
            className="absolute bottom-3"
            style={{ left: x + personWidth + 6 }}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.28, ease: VITY_EASE }}
          >
            <PixelPerson look={DESIGNER_LOOK} mood="happy" flip scale={scale} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Speech bubble */}
      <motion.div
        key={`${pos.stop}-${pos.reply}-${who}`}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.26,
          ease: VITY_EASE,
          delay: walking && !reduceMotion ? 0.45 : 0,
        }}
        className={cn(k.card, "pointer-events-auto absolute rounded-[12px] border p-4 shadow-lg")}
        style={{
          left: bubbleX,
          width: bubbleWidth,
          bottom: personHeight + 26,
          transformOrigin: `${tailX}px 100%`,
        }}
      >
        <span
          aria-hidden="true"
          className={cn(k.card, "absolute -bottom-[7px] size-3 rotate-45 border-b border-r")}
          style={{ left: tailX }}
        />
        <div aria-live="polite">
          <p className={cn("text-[12px]", k.muted)}>
            {pos.reply ? "The designer" : persona.name}
          </p>
          <p className="mt-1 text-[16px] font-medium leading-[1.45] sm:text-[18px]">
            {pos.reply ? stop.designer : stop.says[who]}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" role="group" aria-label="Change who is walking">
            {personas.map((p, i) => (
              <button
                key={p.id}
                type="button"
                title={p.name}
                aria-label={p.name}
                aria-pressed={i === who}
                onClick={() => {
                  playInterfaceSound("toggle")
                  setWho(i)
                  if (pos.reply) moveTo(pos.stop, false)
                }}
                className={cn(
                  "cursor-pointer rounded-[6px] border px-1.5 pb-1 pt-1.5 transition-opacity",
                  i === who ? "border-current" : "border-transparent opacity-50 hover:opacity-100"
                )}
              >
                <PixelPerson look={p.look} mood="neutral" scale={1.5} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className={cn("mr-1 text-[11.5px] tabular-nums", k.muted)}>
              {pos.stop + 1}/{stops.length}
            </span>
            <button type="button" aria-label="End story" onClick={stopStory} className={cn("cursor-pointer p-2", k.quiet)}>
              <X className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Back"
              disabled={pos.stop === 0 && !pos.reply}
              onClick={back}
              className={cn("cursor-pointer p-2 disabled:cursor-default disabled:opacity-30", k.quiet)}
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className={cn("inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-3 py-2 text-[12.5px] font-medium", k.primary)}
            >
              {last && pos.reply ? "Finish" : "Next"}
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  )
}
