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

const RAW_AGENTS: ReadonlyArray<{ name: string; color: string }> = [
  { name: "Ivy", color: "#F97316" },
  { name: "Remy", color: "#14B8A6" },
  { name: "Finn", color: "#EC4899" },
  { name: "Odin", color: "#8B5CF6" },
  { name: "Nova", color: "#06B6D4" },
  { name: "Kai", color: "#EF4444" },
  { name: "Sage", color: "#F59E0B" },
  { name: "Mira", color: "#84CC16" },
  { name: "Juno", color: "#3B82F6" },
  { name: "Noor", color: "#FF5A1F" },
  { name: "Leo", color: "#00C27A" },
  { name: "Wren", color: "#B05CFF" },
]

function contrastInk(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return 0.299 * r + 0.587 * g + 0.114 * b > 155 ? "#09090B" : "#FFFFFF"
}

const AGENTS: readonly AgentDef[] = RAW_AGENTS.map((a) => ({
  id: a.name.toLowerCase(),
  name: a.name,
  initial: a.name[0],
  color: a.color,
  text: contrastInk(a.color),
}))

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

type LayerKind = "box" | "text" | "media"
type LayerState = 0 | 1 | 2 // 0 = pending, 1 = claimed/building, 2 = built
type AgentPhase = "idle" | "move" | "work" | "rest" | "leave"

interface LayerNode {
  el: HTMLElement
  kind: LayerKind
  state: LayerState
  multiline: boolean
}

interface SelectionOverlay {
  id: number
  left: number
  top: number
  width: number
  height: number
  liveW: number
  liveH: number
  color: string
  textColor: string
  caretX: number | null
  caretY: number | null
  caretH: number
}

interface RuntimeAgent {
  uid: number
  def: AgentDef
  phase: AgentPhase
  t: number
  dur: number
  wait: number
  idleElapsed: number
  bend: number
  x: number
  y: number
  fx: number
  fy: number
  tx: number
  ty: number
  opacity: number
  clicking: boolean
  taskIdx: number | null
  sel: SelectionOverlay | null
}

interface RenderedCursor {
  uid: number
  agent: AgentDef
  x: number
  y: number
  opacity: number
  clicking: boolean
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return 1 - (1 - c) ** 3
}

function easeInOutQuad(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return c < 0.5 ? 2 * c * c : 1 - ((-2 * c + 2) ** 2) / 2
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

function classifyLayer(el: HTMLElement, r: DOMRect): LayerKind {
  if (
    el.tagName === "CANVAS" ||
    el.tagName === "IMG" ||
    el.classList.contains("aspect-[16/9]") ||
    el.classList.contains("rounded-[12px]")
  ) {
    return "media"
  }
  if (["H1", "H2", "H3", "P", "BLOCKQUOTE", "LI"].includes(el.tagName)) {
    return "text"
  }
  if (el.tagName === "A" && el.closest("header") && r.height < 40) {
    return "text"
  }
  return "box"
}

function collectLeafLayers(root: HTMLElement): LayerNode[] {
  const raw = Array.from(root.querySelectorAll<HTMLElement>(LAYER_SELECTOR)).filter((el) => {
    if (el.closest("[data-builder-hud]")) return false
    if (el.closest("nav[aria-label='Mobile navigation']")) return false
    if (el.closest("[role='dialog']")) return false
    const r = el.getBoundingClientRect()
    return r.width > 10 && r.height > 10
  })

  const leaves = raw.filter(
    (el, i) => !raw.some((other, j) => i !== j && el.contains(other))
  )

  const scrollY = window.scrollY
  leaves.sort((a, b) => {
    const ra = a.getBoundingClientRect()
    const rb = b.getBoundingClientRect()
    const dy = ra.top + scrollY - (rb.top + scrollY)
    if (Math.abs(dy) > 12) return dy
    return ra.left - rb.left
  })

  return leaves.map((el) => {
    const r = el.getBoundingClientRect()
    const kind = classifyLayer(el, r)
    return {
      el,
      kind,
      state: 0,
      multiline: kind === "text" && r.height > 34,
    }
  })
}

function finishLayerVisual(layer: LayerNode) {
  layer.state = 2
  layer.el.style.clipPath = ""
  layer.el.style.opacity = ""
  layer.el.setAttribute("data-build-state", "built")
}

export function StudioAgentBuilder() {
  const [cursors, setCursors] = React.useState<RenderedCursor[]>([])
  const [selections, setSelections] = React.useState<SelectionOverlay[]>([])
  const [builtCount, setBuiltCount] = React.useState(0)
  const [totalCount, setTotalCount] = React.useState(0)
  const [workingAgents, setWorkingAgents] = React.useState<AgentDef[]>([])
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

    // Skip intro sequence when arriving directly at a deep section anchor
    if (runSeed === 0 && window.location.hash && window.location.hash !== "#intro") {
      setStatus("idle")
      return
    }

    const layers = collectLeafLayers(root)
    if (layers.length === 0) return

    let cancelled = false
    let rafId = 0
    let doneTimer = 0
    let finishingAll = false
    let finishedDone = false
    let uidSeq = 1
    let personaSeq = 0
    let builtSoFar = 0
    let lastTick = performance.now()
    let lastScrollY = window.scrollY
    let scrollBoost = 0
    let scanCooldown = 0
    let hudCooldown = 0

    const agents: RuntimeAgent[] = []

    root.setAttribute("data-studio-building", "true")
    layers.forEach((layer) => {
      layer.el.style.clipPath = ""
      layer.el.style.opacity = ""
      layer.el.setAttribute("data-build-state", "pending")
    })

    setTotalCount(layers.length)
    setBuiltCount(0)
    setWorkingAgents([])
    setCursors([])
    setSelections([])
    setStatus("building")

    const completeLayer = (idx: number) => {
      const layer = layers[idx]
      if (!layer || layer.state === 2) return
      finishLayerVisual(layer)
      builtSoFar += 1
    }

    const spawnAgent = (preferredEdge?: "top" | "bottom") => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const def = AGENTS[personaSeq % AGENTS.length]
      personaSeq += 1

      const sideRoll =
        preferredEdge === "top"
          ? 2
          : preferredEdge === "bottom"
            ? 3
            : Math.floor(Math.random() * 4)

      const startX =
        sideRoll === 0 ? -42 : sideRoll === 1 ? vw + 42 : randRange(vw * 0.08, vw * 0.92)
      const startY =
        sideRoll === 2 ? -42 : sideRoll === 3 ? vh + 42 : randRange(vh * 0.08, vh * 0.85)

      agents.push({
        uid: uidSeq++,
        def,
        phase: "idle",
        t: 0,
        dur: 0,
        wait: randRange(0, 0.08),
        idleElapsed: 0,
        bend: 0,
        x: startX,
        y: startY,
        fx: startX,
        fy: startY,
        tx: startX,
        ty: startY,
        opacity: 1,
        clicking: false,
        taskIdx: null,
        sel: null,
      })
    }

    const sendLeaving = (ag: RuntimeAgent, fast = false) => {
      if (ag.phase === "leave") return
      if (ag.taskIdx !== null && layers[ag.taskIdx]?.state === 1) {
        completeLayer(ag.taskIdx)
      }
      ag.taskIdx = null
      ag.sel = null
      ag.clicking = false
      ag.phase = "leave"
      ag.t = 0
      ag.dur = fast ? 0.24 : randRange(0.36, 0.5)
      ag.fx = ag.x
      ag.fy = ag.y
      const vw = window.innerWidth
      const vh = window.innerHeight
      ag.tx = ag.x < vw * 0.5 ? -84 : vw + 84
      ag.ty = clamp(ag.y + randRange(-110, 110), 24, vh - 24)
    }

    const finalizeAll = () => {
      if (finishedDone) return
      finishedDone = true
      cancelAnimationFrame(rafId)
      layers.forEach((_, idx) => completeLayer(idx))
      root.removeAttribute("data-studio-building")
      setBuiltCount(layers.length)
      setWorkingAgents([])
      setCursors([])
      setSelections([])
      setStatus("done")
      doneTimer = window.setTimeout(() => {
        if (!cancelled) setStatus("idle")
      }, 1500)
    }

    const triggerSkipOrDone = (fast = false) => {
      if (finishingAll) return
      finishingAll = true
      layers.forEach((_, idx) => completeLayer(idx))
      setBuiltCount(layers.length)
      for (const ag of agents) {
        sendLeaving(ag, fast)
      }
      setWorkingAgents([])
      if (agents.length === 0) {
        finalizeAll()
      }
    }

    skipRef.current = () => triggerSkipOrDone(true)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") triggerSkipOrDone(true)
    }
    window.addEventListener("keydown", onKeyDown)

    const collectVisiblePending = (vw: number, vh: number): number[] => {
      const out: number[] = []
      for (let i = 0; i < layers.length; i++) {
        const layer = layers[i]
        if (layer.state !== 0) continue
        const r = layer.el.getBoundingClientRect()
        if (r.width <= 0 || r.height <= 0) {
          completeLayer(i)
          continue
        }
        if (r.bottom < -16) {
          completeLayer(i)
          continue
        }
        if (r.top < vh * 0.94 && r.bottom > -8 && r.left < vw && r.right > 0) {
          out.push(i)
        }
      }
      return out
    }

    const tick = (now: number) => {
      if (cancelled || finishedDone) return

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTick) / 1000))
      lastTick = now

      const vw = window.innerWidth
      const vh = window.innerHeight
      const curScrollY = window.scrollY
      const dyScroll = curScrollY - lastScrollY
      lastScrollY = curScrollY
      const scrollVelocity = Math.abs(dyScroll) / dt
      scrollBoost = Math.max(scrollBoost * Math.exp(-dt / 0.75), Math.min(1, scrollVelocity / 2400))
      const speedMult = 1 + scrollBoost * 1.4

      let visiblePending: number[] = []
      scanCooldown -= dt
      if (scanCooldown <= 0 || scrollBoost > 0.2) {
        visiblePending = collectVisiblePending(vw, vh)
        scanCooldown = 0.08
      } else {
        for (let i = 0; i < layers.length; i++) {
          if (layers[i].state === 0) {
            const r = layers[i].el.getBoundingClientRect()
            if (r.top < vh * 0.94 && r.bottom > -8) visiblePending.push(i)
          }
        }
      }

      // Spawn temporary agents only while unclaimed visible work exists
      if (!finishingAll) {
        const isMobile = vw < 640
        const maxActive = scrollBoost > 0.25 ? (isMobile ? 8 : 16) : isMobile ? 5 : 9
        const activeNonLeaving = agents.filter((a) => a.phase !== "leave").length
        const idleCount = agents.filter((a) => a.phase === "idle").length

        if (visiblePending.length > idleCount && activeNonLeaving < maxActive) {
          const batch = visiblePending.length > 10 || scrollBoost > 0.25 ? 2 : 1
          const edgeHint = scrollBoost > 0.2 ? (dyScroll >= 0 ? "bottom" : "top") : undefined
          for (let k = 0; k < batch; k++) {
            if (agents.filter((a) => a.phase !== "leave").length < maxActive) {
              spawnAgent(edgeHint)
            }
          }
        }
      }

      // Step every live agent
      for (let i = agents.length - 1; i >= 0; i--) {
        const ag = agents[i]
        ag.t += dt

        switch (ag.phase) {
          case "idle": {
            ag.wait -= dt
            if (ag.wait > 0) break

            if (finishingAll) {
              sendLeaving(ag)
              break
            }

            // Find closest unclaimed visible pending layer
            let bestIdx = -1
            let bestScore = Infinity
            for (const candidateIdx of visiblePending) {
              if (layers[candidateIdx].state !== 0) continue
              const cr = layers[candidateIdx].el.getBoundingClientRect()
              const dist = Math.hypot(cr.left - ag.x, cr.top - ag.y) + cr.top * 0.35
              if (dist < bestScore) {
                bestScore = dist
                bestIdx = candidateIdx
              }
            }

            if (bestIdx !== -1) {
              const chosen = layers[bestIdx]
              chosen.state = 1
              ag.taskIdx = bestIdx
              ag.phase = "move"
              ag.t = 0
              ag.idleElapsed = 0
              ag.fx = ag.x
              ag.fy = ag.y
              const tr = chosen.el.getBoundingClientRect()
              ag.tx = chosen.kind === "media" ? tr.left + tr.width * 0.5 : tr.left
              ag.ty = chosen.kind === "media" ? tr.top + tr.height * 0.5 : Math.max(10, tr.top)
              const d = Math.hypot(ag.tx - ag.x, ag.ty - ag.y)
              ag.dur = clamp(d / 1500, 0.2, 0.46) / speedMult
              ag.bend = d > 90 ? randRange(-0.16, 0.16) : 0
            } else {
              // No unclaimed visible layers left: linger briefly then vanish!
              ag.idleElapsed += dt
              if (ag.idleElapsed >= 0.22) {
                sendLeaving(ag)
              }
            }
            break
          }

          case "move": {
            if (ag.taskIdx === null || layers[ag.taskIdx]?.state === 2) {
              ag.taskIdx = null
              ag.phase = "idle"
              ag.t = 0
              ag.idleElapsed = 0
              break
            }

            const layer = layers[ag.taskIdx]
            const tr = layer.el.getBoundingClientRect()
            const targetX = layer.kind === "media" ? tr.left + tr.width * 0.5 : tr.left
            const targetY =
              layer.kind === "media" ? tr.top + tr.height * 0.5 : Math.max(10, tr.top)

            const p = easeOutCubic(ag.t / Math.max(0.01, ag.dur))
            const dx = targetX - ag.fx
            const dy = targetY - ag.fy
            const arc = Math.sin(Math.PI * p) * ag.bend
            ag.x = ag.fx + dx * p - dy * arc
            ag.y = ag.fy + dy * p + dx * arc

            if (ag.t >= ag.dur) {
              ag.phase = "work"
              ag.t = 0
              ag.clicking = true
              layer.el.setAttribute("data-build-state", "building")

              if (layer.kind === "media") {
                layer.el.style.opacity = "0"
                ag.dur = 0.36 / speedMult
              } else if (layer.kind === "text") {
                layer.el.style.clipPath = layer.multiline
                  ? "inset(0 0 100% 0)"
                  : "inset(0 100% 0 0)"
                const diag = Math.hypot(tr.width, tr.height)
                ag.dur = clamp(diag / 1150, 0.18, 0.48) / speedMult
              } else {
                layer.el.style.clipPath = "inset(0 100% 100% 0)"
                const diag = Math.hypot(tr.width, Math.min(tr.height, vh))
                ag.dur = clamp(diag / 1200, 0.24, 0.54) / speedMult
              }
            }
            break
          }

          case "work": {
            if (ag.taskIdx === null || layers[ag.taskIdx]?.state === 2) {
              ag.sel = null
              ag.clicking = false
              ag.phase = "idle"
              ag.t = 0
              break
            }

            const layer = layers[ag.taskIdx]
            const tr = layer.el.getBoundingClientRect()
            const rawP = clamp(ag.t / Math.max(0.01, ag.dur), 0, 1)
            const p = easeInOutQuad(rawP)

            if (layer.kind === "media") {
              layer.el.style.opacity = String(p)
              ag.x = clamp(tr.left + tr.width * 0.5, 16, vw - 48)
              ag.y = clamp(tr.top + tr.height * 0.5, 16, vh - 48)
              ag.sel = {
                id: ag.uid,
                left: Math.max(4, tr.left),
                top: Math.max(4, tr.top),
                width: Math.max(20, tr.width),
                height: Math.max(20, tr.height),
                liveW: Math.round(tr.width),
                liveH: Math.round(tr.height),
                color: ag.def.color,
                textColor: ag.def.text,
                caretX: null,
                caretY: null,
                caretH: 0,
              }
            } else if (layer.kind === "text") {
              if (layer.multiline) {
                layer.el.style.clipPath = `inset(0 0 ${(1 - p) * 100}% 0)`
                const curY = tr.top + tr.height * p
                const curX = tr.left + Math.min(tr.width, tr.width * ((p * 2.2) % 1 || 1))
                ag.x = clamp(curX + 6, 16, vw - 56)
                ag.y = clamp(curY, 16, vh - 40)
                ag.sel = {
                  id: ag.uid,
                  left: Math.max(4, tr.left - 3),
                  top: Math.max(4, tr.top - 2),
                  width: Math.max(22, tr.width + 6),
                  height: Math.max(18, Math.max(22, tr.height * p) + 4),
                  liveW: Math.round(tr.width),
                  liveH: Math.round(tr.height * p),
                  color: ag.def.color,
                  textColor: ag.def.text,
                  caretX: Math.min(tr.right, curX),
                  caretY: Math.max(4, curY - 14),
                  caretH: 18,
                }
              } else {
                layer.el.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`
                const frontierX = tr.left + tr.width * p
                ag.x = clamp(frontierX + 4, 16, vw - 56)
                ag.y = clamp(tr.bottom - 4, 16, vh - 40)
                ag.sel = {
                  id: ag.uid,
                  left: Math.max(4, tr.left - 3),
                  top: Math.max(4, tr.top - 2),
                  width: Math.max(18, tr.width * p + 6),
                  height: Math.max(18, tr.height + 4),
                  liveW: Math.round(tr.width * p),
                  liveH: Math.round(tr.height),
                  color: ag.def.color,
                  textColor: ag.def.text,
                  caretX: frontierX,
                  caretY: tr.top + tr.height * 0.14,
                  caretH: Math.max(12, tr.height * 0.72),
                }
              }
            } else {
              layer.el.style.clipPath = `inset(0 ${(1 - p) * 100}% ${(1 - p) * 100}% 0)`
              const boxW = Math.max(18, tr.width * p)
              const boxH = Math.max(18, tr.height * p)
              ag.x = clamp(tr.left + tr.width * p, 16, vw - 48)
              ag.y = clamp(tr.top + Math.min(tr.height, vh) * p, 16, vh - 40)
              ag.sel = {
                id: ag.uid,
                left: Math.max(4, tr.left - 2),
                top: Math.max(4, tr.top - 2),
                width: boxW + 4,
                height: boxH + 4,
                liveW: Math.round(boxW),
                liveH: Math.round(boxH),
                color: ag.def.color,
                textColor: ag.def.text,
                caretX: null,
                caretY: null,
                caretH: 0,
              }
            }

            if (rawP >= 1) {
              completeLayer(ag.taskIdx)
              ag.taskIdx = null
              ag.clicking = false
              ag.phase = "rest"
              ag.t = 0
              ag.dur = randRange(0.08, 0.14)
            }
            break
          }

          case "rest": {
            if (ag.t >= ag.dur) {
              ag.sel = null
              ag.phase = "idle"
              ag.t = 0
              ag.wait = 0
              ag.idleElapsed = 0
            }
            break
          }

          case "leave": {
            const p = easeInOutQuad(ag.t / Math.max(0.01, ag.dur))
            ag.x = ag.fx + (ag.tx - ag.fx) * p
            ag.y = ag.fy + (ag.ty - ag.fy) * p
            ag.opacity = clamp(1 - p * 1.1, 0, 1)
            if (p >= 1) {
              agents.splice(i, 1)
            }
            break
          }
        }
      }

      // Sync React HUD / cursor overlay state
      setCursors(
        agents.map((a) => ({
          uid: a.uid,
          agent: a.def,
          x: a.x,
          y: a.y,
          opacity: a.opacity,
          clicking: a.clicking,
        }))
      )

      const activeSels: SelectionOverlay[] = []
      for (const a of agents) {
        if (a.sel) activeSels.push(a.sel)
      }
      setSelections(activeSels)

      hudCooldown -= dt
      if (hudCooldown <= 0 || builtSoFar >= layers.length) {
        hudCooldown = 0.08
        setBuiltCount(builtSoFar)
        setWorkingAgents(agents.filter((a) => a.phase !== "leave").map((a) => a.def))
      }

      const atBottom = vh + curScrollY >= document.documentElement.scrollHeight - 8
      if (!finishingAll && (builtSoFar >= layers.length || (atBottom && visiblePending.length === 0 && agents.every((a) => a.phase === "idle" || a.phase === "leave")))) {
        triggerSkipOrDone()
      }

      if (finishingAll && agents.length === 0) {
        finalizeAll()
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      window.clearTimeout(doneTimer)
      window.removeEventListener("keydown", onKeyDown)
      root.removeAttribute("data-studio-building")
      layers.forEach((layer) => {
        layer.el.style.clipPath = ""
        layer.el.style.opacity = ""
        layer.el.removeAttribute("data-build-state")
      })
    }
  }, [runSeed])

  if (status === "idle") {
    return null
  }

  const pct = totalCount > 0 ? Math.min(100, Math.round((builtCount / totalCount) * 100)) : 100
  const activeCount = workingAgents.length
  const visiblePillAgents = workingAgents.slice(0, 4)

  return (
    <>
      {/* Multiplayer Cursors + Live Figma Selection Frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
      >
        {selections.map((sel) => (
          <React.Fragment key={sel.id}>
            <div
              style={{
                left: sel.left,
                top: sel.top,
                width: sel.width,
                height: sel.height,
                borderColor: sel.color,
              }}
              className="fixed rounded-[3px] border"
            >
              {/* 4 corner handles */}
              <span
                style={{ borderColor: sel.color }}
                className="absolute -left-[3px] -top-[3px] size-[5px] border bg-white"
              />
              <span
                style={{ borderColor: sel.color }}
                className="absolute -right-[3px] -top-[3px] size-[5px] border bg-white"
              />
              <span
                style={{ borderColor: sel.color }}
                className="absolute -bottom-[3px] -left-[3px] size-[5px] border bg-white"
              />
              <span
                style={{ borderColor: sel.color }}
                className="absolute -bottom-[3px] -right-[3px] size-[5px] border bg-white"
              />

              {/* Live W x H readout */}
              {sel.liveW >= 24 && sel.liveH >= 16 ? (
                <span
                  style={{ backgroundColor: sel.color, color: sel.textColor }}
                  className="absolute -top-[16px] left-0 whitespace-nowrap rounded-[3px] px-1 font-mono text-[8.5px] leading-[13px] font-medium shadow-sm"
                >
                  {sel.liveW} × {sel.liveH}
                </span>
              ) : null}
            </div>

            {sel.caretX !== null && sel.caretY !== null ? (
              <div
                style={{
                  left: sel.caretX,
                  top: sel.caretY,
                  height: sel.caretH,
                  backgroundColor: sel.color,
                }}
                className="fixed w-[1.5px]"
              />
            ) : null}
          </React.Fragment>
        ))}

        {cursors.map((c) => (
          <div
            key={c.uid}
            data-builder-cursor
            style={{
              transform: `translate3d(${c.x}px, ${c.y}px, 0) scale(${c.clicking ? 0.92 : 1})`,
              opacity: c.opacity,
            }}
            className="fixed left-0 top-0 will-change-transform"
          >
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
          {visiblePillAgents.length > 0 ? (
            <div className="flex items-center -space-x-1.5 shrink-0">
              {visiblePillAgents.map((ag, idx) => (
                <span
                  key={`${ag.id}-${idx}`}
                  style={{ backgroundColor: ag.color, color: ag.text }}
                  className="inline-flex size-5 items-center justify-center rounded-full border border-zinc-950 text-[9.5px] font-semibold"
                >
                  {ag.initial}
                </span>
              ))}
            </div>
          ) : (
            <span
              aria-hidden="true"
              className={`inline-block size-2 rounded-full shrink-0 ${
                status === "done" ? "bg-lime-400" : "bg-zinc-500 animate-pulse"
              }`}
            />
          )}

          <span className="whitespace-nowrap text-[11px] font-medium text-white">
            {status === "done" ? "Built" : `${activeCount} agents`}
          </span>

          <span className="whitespace-nowrap font-mono text-[10.5px] tabular-nums text-zinc-400">
            {builtCount}/{totalCount} layers
          </span>

          <div className="h-1.5 w-14 overflow-hidden rounded-full bg-zinc-800 sm:w-20 shrink-0">
            <div
              className="h-full rounded-full bg-lime-400 transition-[width] duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>

          <span className="hidden whitespace-nowrap text-[11px] text-zinc-400 sm:inline">
            {status === "done"
              ? "All layers ready"
              : activeCount === 0
                ? "scroll to keep building"
                : "building fold"}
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
