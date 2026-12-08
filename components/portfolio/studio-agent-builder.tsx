"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

interface AgentDef {
  id: string
  name: string
  initial: string
  color: string
  text: string
}

const AGENTS: readonly AgentDef[] = [
  { id: "ivy", name: "Ivy", initial: "I", color: "#F97316", text: "#FFFFFF" },
  { id: "remy", name: "Remy", initial: "R", color: "#14B8A6", text: "#042F2E" },
  { id: "finn", name: "Finn", initial: "F", color: "#EC4899", text: "#FFFFFF" },
  { id: "odin", name: "Odin", initial: "O", color: "#8B5CF6", text: "#FFFFFF" },
  { id: "nova", name: "Nova", initial: "N", color: "#06B6D4", text: "#083344" },
  { id: "kai", name: "Kai", initial: "K", color: "#EF4444", text: "#FFFFFF" },
  { id: "sage", name: "Sage", initial: "S", color: "#F59E0B", text: "#18181B" },
  { id: "mira", name: "Mira", initial: "M", color: "#84CC16", text: "#1A2E05" },
]

const LAYER_SELECTOR = [
  "header nav a",
  "header nav button",
  "#intro button",
  "#intro a",
  "#intro h1",
  "#intro p",
  "#intro .aspect-\\[16\\/9\\]",
  "#projects h2",
  "#projects article > a",
  "#projects article h3",
  "#projects article p",
  "#projects article > div:last-child a",
  "#sandbox h2",
  "#sandbox .rounded-\\[12px\\]",
  "#sandbox a",
  "#github-activity h2",
  "#github-activity > div:last-child",
  "#about h2",
  "#about li",
  "#career h2",
  "#career article h3",
  "#career article p",
  "#career article li",
  "#testimonials h2",
  "#testimonials blockquote",
  "#testimonials figure",
  "#contact h2",
  "#contact form",
  "footer button",
  "footer a",
].join(",")

interface ActiveCursor {
  agent: AgentDef
  x: number
  y: number
  visible: boolean
}

interface FlashFrame {
  id: number
  left: number
  top: number
  width: number
  height: number
  color: string
  agentName: string
  showCaret: boolean
}

interface LayerNode {
  el: HTMLElement
  built: boolean
  claimedBy: string | null
  isTextLike: boolean
}

interface RuntimeAgent {
  def: AgentDef
  x: number
  y: number
  targetIdx: number | null
  claimTime: number
  cooldownUntil: number
  active: boolean
}

function collectLeafLayers(root: HTMLElement): LayerNode[] {
  const raw = Array.from(root.querySelectorAll<HTMLElement>(LAYER_SELECTOR)).filter((el) => {
    if (el.closest("[data-builder-hud]")) return false
    if (el.closest("nav[aria-label='Mobile navigation']")) return false
    if (el.closest("[role='dialog']")) return false
    const r = el.getBoundingClientRect()
    return r.width > 10 && r.height > 10
  })

  // Keep leaf-most nodes so parent cards and child lines don't fight each other
  const leaves = raw.filter(
    (el, i) => !raw.some((other, j) => i !== j && el.contains(other))
  )

  const scrollY = window.scrollY
  leaves.sort((a, b) => {
    const ra = a.getBoundingClientRect()
    const rb = b.getBoundingClientRect()
    const dy = (ra.top + scrollY) - (rb.top + scrollY)
    if (Math.abs(dy) > 12) return dy
    return ra.left - rb.left
  })

  return leaves.map((el) => ({
    el,
    built: false,
    claimedBy: null,
    isTextLike: ["H1", "H2", "H3", "P", "BLOCKQUOTE", "A", "BUTTON", "LI"].includes(
      el.tagName
    ),
  }))
}

export function StudioAgentBuilder() {
  const [cursors, setCursors] = React.useState<ActiveCursor[]>([])
  const [flashes, setFlashes] = React.useState<FlashFrame[]>([])
  const [builtCount, setBuiltCount] = React.useState(0)
  const [totalCount, setTotalCount] = React.useState(0)
  const [activeAgentCount, setActiveAgentCount] = React.useState(3)
  const [status, setStatus] = React.useState<"idle" | "building" | "done">("idle")
  const [runSeed, setRunSeed] = React.useState(0)

  const skipRef = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    const onReplay = () => {
      window.scrollTo({ top: 0, behavior: "instant" })
      window.setTimeout(() => {
        setRunSeed((s) => s + 1)
      }, 40)
    }
    window.addEventListener("studio:replay-build", onReplay)
    return () => window.removeEventListener("studio:replay-build", onReplay)
  }, [])

  React.useEffect(() => {
    const root = document.querySelector<HTMLElement>(".studio-root")
    if (!root) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStatus("idle")
      return
    }

    // Skip blocking opening choreography if arriving directly on a deep anchor hash
    if (runSeed === 0 && window.location.hash && window.location.hash !== "#intro") {
      setStatus("idle")
      return
    }

    let rafId = 0
    let doneTimer = 0
    let cancelled = false
    let flashSeq = 0
    let activeFlashes: (FlashFrame & { expiresAt: number })[] = []

    const layers = collectLeafLayers(root)
    if (layers.length === 0) return

    root.setAttribute("data-studio-building", "true")
    layers.forEach((layer) => {
      layer.el.setAttribute("data-build-state", "pending")
    })

    const vw = window.innerWidth
    const vh = window.innerHeight

    // 3 lead agents enter immediately on mount; up to 8 join when scrolling dense sections
    const runtimeAgents: RuntimeAgent[] = AGENTS.map((def, idx) => ({
      def,
      x: vw - 40 - (idx % 3) * 12,
      y: Math.min(vh - 90, 96 + idx * 54),
      targetIdx: null,
      claimTime: 0,
      cooldownUntil: performance.now() + idx * 90,
      active: idx < 3,
    }))

    setTotalCount(layers.length)
    setBuiltCount(0)
    setActiveAgentCount(3)
    setStatus("building")

    let lastStepAt = 0
    let builtSoFar = 0
    let finishedState = false

    const emitFlash = (
      rect: DOMRect,
      agent: AgentDef,
      showCaret: boolean,
      now: number
    ) => {
      flashSeq += 1
      activeFlashes = [
        ...activeFlashes.filter((f) => f.expiresAt > now).slice(-4),
        {
          id: flashSeq,
          left: Math.max(4, rect.left - 3),
          top: Math.max(4, rect.top - 2),
          width: Math.max(18, rect.width + 6),
          height: Math.max(16, rect.height + 4),
          color: agent.color,
          agentName: agent.name,
          showCaret,
          expiresAt: now + 260,
        },
      ]
      setFlashes([...activeFlashes])
    }

    const revealLayer = (idx: number, agent: AgentDef | null, now: number) => {
      const layer = layers[idx]
      if (!layer || layer.built) return
      layer.built = true
      layer.claimedBy = null
      layer.el.setAttribute("data-build-state", "built")
      builtSoFar += 1
      setBuiltCount(builtSoFar)

      if (agent) {
        const rect = layer.el.getBoundingClientRect()
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          emitFlash(rect, agent, layer.isTextLike && rect.width < 460, now)
        }
      }
    }

    const completeAll = () => {
      if (finishedState) return
      finishedState = true
      cancelAnimationFrame(rafId)
      layers.forEach((layer) => {
        if (!layer.built) {
          layer.built = true
          layer.el.setAttribute("data-build-state", "built")
        }
      })
      builtSoFar = layers.length
      setBuiltCount(layers.length)
      setCursors([])
      setFlashes([])
      root.removeAttribute("data-studio-building")
      setStatus("done")
      doneTimer = window.setTimeout(() => {
        if (!cancelled) setStatus("idle")
      }, 1500)
    }

    skipRef.current = completeAll

    const tick = (now: number) => {
      if (cancelled || finishedState) return

      const curW = window.innerWidth
      const curH = window.innerHeight

      // 1. Any pending layers already scrolled above viewport complete instantly
      for (let i = 0; i < layers.length; i++) {
        if (layers[i].built) continue
        const r = layers[i].el.getBoundingClientRect()
        if (r.bottom < -16) {
          revealLayer(i, null, now)
        }
      }

      // 2. Determine visible pending indices
      const visiblePending: number[] = []
      for (let i = 0; i < layers.length; i++) {
        if (layers[i].built || layers[i].claimedBy) continue
        const r = layers[i].el.getBoundingClientRect()
        if (r.top < curH * 0.94 && r.bottom > -8) {
          visiblePending.push(i)
        }
      }

      // Dynamically scale agent count between 3 and 8 based on visible unbuilt backlog
      const desiredAgents =
        visiblePending.length > 10
          ? 7
          : visiblePending.length > 5
            ? 5
            : 3
      let activeNow = 0
      for (let a = 0; a < runtimeAgents.length; a++) {
        const shouldBeActive = a < desiredAgents && (visiblePending.length > 0 || a < 3)
        if (shouldBeActive && !runtimeAgents[a].active) {
          runtimeAgents[a].x = curW - 28 - (a % 3) * 16
          runtimeAgents[a].y = Math.max(80, curH * 0.25 + ((a * 73) % (curH * 0.55)))
        }
        runtimeAgents[a].active = shouldBeActive
        if (shouldBeActive) activeNow++
      }
      setActiveAgentCount((prev) => (prev !== activeNow ? activeNow : prev))

      // 3. Assign free active agents to next unclaimed visible layers
      for (let a = 0; a < runtimeAgents.length; a++) {
        const ag = runtimeAgents[a]
        if (!ag.active) continue

        if (ag.targetIdx !== null && layers[ag.targetIdx]?.built) {
          ag.targetIdx = null
        }

        if (ag.targetIdx === null && now >= ag.cooldownUntil && now - lastStepAt >= 55) {
          const nextIdx = visiblePending.shift()
          if (nextIdx !== undefined) {
            layers[nextIdx].claimedBy = ag.def.id
            ag.targetIdx = nextIdx
            ag.claimTime = now
            lastStepAt = now
          }
        }
      }

      // 4. Move each active agent smoothly toward its claimed layer or gentle idle perch
      const heroAnchored = curW < 640 ? curW - 76 : Math.min(curW - 110, (curW + 632) / 2 - 40)
      for (let a = 0; a < runtimeAgents.length; a++) {
        const ag = runtimeAgents[a]
        if (!ag.active) continue

        let tx = heroAnchored - (a % 2) * 34
        let ty = Math.min(curH - 120, 195 + a * 88 + Math.sin(now * 0.002 + a) * 4)

        if (ag.targetIdx !== null) {
          const layer = layers[ag.targetIdx]
          const r = layer.el.getBoundingClientRect()
          tx = Math.min(curW - 56, Math.max(24, r.right - Math.min(18, r.width * 0.12)))
          ty = Math.min(curH - 40, Math.max(24, r.bottom - Math.min(8, r.height * 0.18)))

          const dx = tx - ag.x
          const dy = ty - ag.y
          ag.x += dx * 0.26
          ag.y += dy * 0.26

          const arrived = Math.hypot(dx, dy) < 20 || now - ag.claimTime > 240
          if (arrived) {
            revealLayer(ag.targetIdx, ag.def, now)
            ag.targetIdx = null
            ag.cooldownUntil = now + 65
          }
        } else {
          ag.x += (tx - ag.x) * 0.12
          ag.y += (ty - ag.y) * 0.12
        }
      }

      // Prune expired flashes
      if (activeFlashes.some((f) => f.expiresAt <= now)) {
        activeFlashes = activeFlashes.filter((f) => f.expiresAt > now)
        setFlashes([...activeFlashes])
      }

      setCursors(
        runtimeAgents
          .filter((a) => a.active)
          .map((a) => ({
            agent: a.def,
            x: a.x,
            y: a.y,
            visible: true,
          }))
      )

      if (builtSoFar >= layers.length) {
        completeAll()
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      window.clearTimeout(doneTimer)
      root.removeAttribute("data-studio-building")
      layers.forEach((layer) => layer.el.removeAttribute("data-build-state"))
    }
  }, [runSeed])

  if (status === "idle") {
    return null
  }

  const pct = totalCount > 0 ? Math.min(100, Math.round((builtCount / totalCount) * 100)) : 100
  const displayedAgents = AGENTS.slice(0, Math.max(3, activeAgentCount))

  return (
    <>
      {/* Multiplayer Cursors + Figma Selection Frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
      >
        {flashes.map((frame) => (
          <div
            key={frame.id}
            style={{
              left: frame.left,
              top: frame.top,
              width: frame.width,
              height: frame.height,
              borderColor: frame.color,
            }}
            className="fixed rounded-[4px] border transition-opacity duration-150"
          >
            {/* 4 Figma corner resize handles */}
            <span
              style={{ borderColor: frame.color }}
              className="absolute -left-[3px] -top-[3px] size-[5px] border bg-white"
            />
            <span
              style={{ borderColor: frame.color }}
              className="absolute -right-[3px] -top-[3px] size-[5px] border bg-white"
            />
            <span
              style={{ borderColor: frame.color }}
              className="absolute -bottom-[3px] -left-[3px] size-[5px] border bg-white"
            />
            <span
              style={{ borderColor: frame.color }}
              className="absolute -bottom-[3px] -right-[3px] size-[5px] border bg-white"
            />

            {/* Dimension readout */}
            <span
              style={{ backgroundColor: frame.color }}
              className="absolute -top-[16px] left-0 rounded-[3px] px-1 font-mono text-[8.5px] leading-[13px] font-medium text-white shadow-sm"
            >
              {Math.round(frame.width)}×{Math.round(frame.height)}
            </span>

            {/* Crisp typing caret at end of text layers */}
            {frame.showCaret ? (
              <span
                style={{ backgroundColor: frame.color }}
                className="absolute right-1.5 top-1/2 h-[65%] w-[1.5px] -translate-y-1/2 animate-pulse"
              />
            ) : null}
          </div>
        ))}

        {cursors.map((c) => (
          <div
            key={c.agent.id}
            style={{
              transform: `translate3d(${c.x}px, ${c.y}px, 0)`,
            }}
            className="fixed left-0 top-0 will-change-transform"
          >
            {/* Figma pointer SVG */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]"
            >
              <path
                d="M4.5 3.5L19.5 10.5L12.5 13L9.5 20L4.5 3.5Z"
                fill={c.agent.color}
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            {/* Agent name pill */}
            <span
              style={{
                backgroundColor: c.agent.color,
                color: c.agent.text,
              }}
              className="ml-3.5 -mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium leading-none shadow-md"
            >
              {c.agent.name}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Floating Build Telemetry HUD Pill */}
      <div
        data-builder-hud
        className="fixed bottom-[68px] left-1/2 z-[9995] max-w-[calc(100vw-24px)] -translate-x-1/2 md:bottom-5"
      >
        <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-zinc-950/95 px-3 py-1.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md">
          {/* Overlapping agent initials stack */}
          <div className="flex items-center -space-x-1.5 shrink-0">
            {displayedAgents.slice(0, 3).map((ag) => (
              <span
                key={ag.id}
                style={{ backgroundColor: ag.color, color: ag.text }}
                className="inline-flex size-5 items-center justify-center rounded-full border border-zinc-950 text-[9.5px] font-semibold"
              >
                {ag.initial}
              </span>
            ))}
          </div>

          <span className="whitespace-nowrap text-[11px] font-medium text-white">
            {status === "done" ? "Built" : `${activeAgentCount} agents`}
          </span>

          <span className="whitespace-nowrap font-mono text-[10.5px] tabular-nums text-zinc-400">
            {builtCount}/{totalCount} layers
          </span>

          {/* Progress track */}
          <div className="h-1.5 w-14 overflow-hidden rounded-full bg-zinc-800 sm:w-20 shrink-0">
            <div
              className="h-full rounded-full bg-lime-400 transition-[width] duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>

          <span className="hidden whitespace-nowrap text-[11px] text-zinc-400 sm:inline">
            {status === "done" ? "All layers ready" : "scroll to keep building"}
          </span>

          {status === "building" ? (
            <button
              type="button"
              onClick={() => skipRef.current()}
              className="ml-0.5 cursor-pointer rounded-full bg-zinc-800 px-2.5 py-0.5 text-[10.5px] font-medium text-zinc-200 transition-colors hover:bg-zinc-700 hover:text-white shrink-0"
            >
              Skip
            </button>
          ) : (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("studio:replay-build"))}
              className="ml-0.5 inline-flex cursor-pointer items-center gap-1 rounded-full bg-zinc-800 px-2.5 py-0.5 text-[10.5px] font-medium text-zinc-200 transition-colors hover:bg-zinc-700 hover:text-white shrink-0"
            >
              <RotateCcw className="size-2.5" />
              <span>Replay</span>
            </button>
          )}
        </div>
      </div>
    </>
  )
}
