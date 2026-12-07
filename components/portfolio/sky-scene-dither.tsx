"use client"

import * as React from "react"
import Image from "next/image"
import { PROFILE } from "@/lib/portfolio-data"
import { playInterfaceSound } from "@/lib/interface-sounds"

/** Maps current IST hour (0..24) onto our Day (0.0) → Dusk (0.5) → Night (1.0) rail */
function getInitialSkyProgress(date: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: PROFILE.timezone,
    hour12: false,
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(date)
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 22) % 24
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0)
  const hour = h + m / 60

  if (hour >= 7 && hour <= 16) {
    // Daytime span -> left-to-gold zone
    return 0.08 + ((hour - 7) / 9) * 0.24
  }
  if (hour > 16 && hour < 19.5) {
    // Sunset / twilight span -> coral/violet middle
    return 0.35 + ((hour - 16) / 3.5) * 0.35
  }
  if (hour >= 5 && hour < 7) {
    // Dawn transition -> coral back toward day
    return 0.65 - ((hour - 5) / 2) * 0.45
  }
  // Nighttime -> right indigo zone
  return 0.88
}

function getSkyPhase(progress: number): {
  label: string
  timeHint: string
  isNight: boolean
} {
  if (progress < 0.34) {
    return { label: "Day", timeHint: "Daytime pitch", isNight: false }
  }
  if (progress < 0.56) {
    return { label: "Golden hour", timeHint: "Golden hour", isNight: false }
  }
  if (progress < 0.72) {
    return { label: "Dusk", timeHint: "Twilight", isNight: true }
  }
  return { label: "Night", timeHint: "Floodlit night", isNight: true }
}

// Star locations matching upper sky band above treeline (normalized)
const TWINKLE_STARS = [
  { x: 0.24, y: 0.14, phase: 0.2, r: 1.5 },
  { x: 0.28, y: 0.20, phase: 1.4, r: 1.1 },
  { x: 0.31, y: 0.12, phase: 2.3, r: 1.3 },
  { x: 0.41, y: 0.15, phase: 3.1, r: 1.2 },
  { x: 0.48, y: 0.12, phase: 0.8, r: 1.4 },
  { x: 0.56, y: 0.13, phase: 2.6, r: 1.3 },
  { x: 0.61, y: 0.17, phase: 1.9, r: 1.5 },
  { x: 0.68, y: 0.11, phase: 3.8, r: 1.2 },
  { x: 0.74, y: 0.19, phase: 0.5, r: 1.4 },
  { x: 0.79, y: 0.14, phase: 2.9, r: 1.2 },
]

export function SkySceneDither() {
  const [progress, setProgress] = React.useState<number>(0.88)
  const railRef = React.useRef<HTMLDivElement>(null)
  const fxCanvasRef = React.useRef<HTMLCanvasElement>(null)
  const draggingRef = React.useRef(false)

  // Initialize from current IST time on mount
  React.useEffect(() => {
    setProgress(getInitialSkyProgress(new Date()))
  }, [])

  // Compute Day vs Night blend curves
  // Day visible smoothly until ~0.72; Night emerges smoothly from ~0.34..0.76
  const nightMix = Math.min(1, Math.max(0, (progress - 0.32) / 0.42))
  const duskGlow = Math.sin(Math.min(1, Math.max(0, (progress - 0.26) / 0.48)) * Math.PI)

  // Subtle living canvas overlay: floodlight glow & twinkling stars at dusk/night
  React.useEffect(() => {
    const canvas = fxCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const W = 512
    const H = 288
    canvas.width = W
    canvas.height = H

    let rafId = 0
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const renderFx = (now: number) => {
      ctx.clearRect(0, 0, W, H)

      if (nightMix > 0.05) {
        const t = now * 0.001

        // Subtle warm breathing glow on stadium floodlights (left & right towers)
        const pulseL = 0.85 + 0.15 * Math.sin(t * 2.1)
        const pulseR = 0.85 + 0.15 * Math.sin(t * 2.1 + 1.3)
        const floodOpacity = nightMix * 0.26

        for (const tower of [
          { x: W * 0.258, y: H * 0.432, p: pulseL },
          { x: W * 0.752, y: H * 0.432, p: pulseR },
        ]) {
          const grad = ctx.createRadialGradient(
            tower.x,
            tower.y,
            2,
            tower.x,
            tower.y,
            56 * tower.p
          )
          grad.addColorStop(0, `rgba(255, 232, 165, ${(floodOpacity * 1.15).toFixed(3)})`)
          grad.addColorStop(0.45, `rgba(255, 196, 95, ${(floodOpacity * 0.45).toFixed(3)})`)
          grad.addColorStop(1, "rgba(255, 180, 80, 0)")
          ctx.fillStyle = grad
          ctx.fillRect(tower.x - 64, tower.y - 64, 128, 128)
        }

        // Crisp 2x2 pixel twinkling stars in the upper night sky
        const starStrength = Math.max(0, (nightMix - 0.35) / 0.65)
        if (starStrength > 0) {
          for (const st of TWINKLE_STARS) {
            const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.4 + st.phase))
            const alpha = (starStrength * twinkle * 0.75).toFixed(3)
            ctx.fillStyle = `rgba(255, 250, 232, ${alpha})`
            const sz = st.r * 2
            ctx.fillRect(Math.round(st.x * W), Math.round(st.y * H), sz, sz)
          }
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(renderFx)
      }
    }

    rafId = requestAnimationFrame(renderFx)
    return () => cancelAnimationFrame(rafId)
  }, [nightMix])

  const updateFromClientX = (clientX: number) => {
    const rail = railRef.current
    if (!rail) return
    const rect = rail.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    const next = Number(ratio.toFixed(3))
    setProgress((prev) => {
      if (Math.abs(next - prev) >= 0.025) {
        playInterfaceSound("tick")
      }
      return next
    })
  }

  const phase = getSkyPhase(progress)
  const pct = progress * 100

  return (
    <div
      className="rise mt-8 flex flex-col items-center"
      style={{ "--i": 4 } as React.CSSProperties}
    >
      {/* Feathered 16:9 Football Stadium Day ↔ Night Canvas Container */}
      <div
        className="relative aspect-[16/9] w-full max-w-[580px] overflow-hidden select-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 68% 68% at 50% 50%, #000 42%, rgba(0,0,0,0.45) 68%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 68% at 50% 50%, #000 42%, rgba(0,0,0,0.45) 68%, transparent 92%)",
        }}
      >
        {/* Base Layer: Daytime Stadium Pitch */}
        <Image
          src="/images/studio/football-day.jpg"
          alt="Pixel-dithered forest football pitch in daylight"
          width={1024}
          height={576}
          priority
          className="absolute inset-0 size-full object-cover transition-opacity duration-200"
          style={{ opacity: 1 - nightMix * 0.94 }}
        />

        {/* Sunset / Golden Hour Atmospheric Glow Tint during transitions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-200"
          style={{
            opacity: duskGlow * 0.72,
            background:
              "linear-gradient(180deg, rgba(244, 114, 128, 0.75) 0%, rgba(251, 146, 60, 0.8) 48%, rgba(30, 27, 75, 0.45) 100%)",
          }}
        />

        {/* Night Layer: Starry Floodlit Night Stadium Pitch */}
        <Image
          src="/images/studio/football-night.jpg"
          alt="Pixel-dithered forest football pitch under night floodlights and moon"
          width={1024}
          height={576}
          priority
          className="absolute inset-0 size-full object-cover transition-opacity duration-200"
          style={{ opacity: nightMix }}
        />

        {/* Subtle Living Lighting & Stars FX Overlay */}
        <canvas
          ref={fxCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full mix-blend-screen"
        />
      </div>

      {/* Interactive Day → Dusk → Night Scrubber Dial */}
      <div className="mt-2.5 flex w-full max-w-[340px] items-center gap-3 px-2 select-none">
        <button
          type="button"
          data-sound-custom
          onClick={() => {
            playInterfaceSound("toggle")
            setProgress(0.12)
          }}
          title="Jump to Daytime pitch"
          className={`cursor-pointer font-mono text-[11px] transition-colors ${
            !phase.isNight
              ? "text-foreground"
              : "text-muted-foreground/70 hover:text-foreground"
          }`}
        >
          दिन
        </button>

        <div
          ref={railRef}
          role="slider"
          tabIndex={0}
          aria-label="Time of day in the football pitch scene, day to night"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          aria-valuetext={`${phase.timeHint} (${phase.label})`}
          title={`${phase.timeHint}: drag or click to switch Day ↔ Night`}
          onPointerDown={(e) => {
            draggingRef.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            updateFromClientX(e.clientX)
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) {
              updateFromClientX(e.clientX)
            }
          }}
          onPointerUp={() => {
            draggingRef.current = false
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              playInterfaceSound("tick")
              setProgress((p) => Math.min(1, p + 0.05))
            }
            if (e.key === "ArrowLeft") {
              playInterfaceSound("tick")
              setProgress((p) => Math.max(0, p - 0.05))
            }
          }}
          className="relative h-8 flex-1 cursor-ew-resize touch-none outline-none focus-visible:ring-1 focus-visible:ring-foreground/40"
        >
          {/* Colored sky-spectrum tick rail matching Day → Sunset → Night */}
          <div className="sky-rail absolute inset-x-0 top-1/2 h-3 -translate-y-1/2" />

          {/* Perforated stamp scrubber thumb */}
          <span
            className="stamp-control pointer-events-none absolute top-1/2 flex h-7 w-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center p-[2.5px] transition-[left] duration-75 ease-out"
            style={{ left: `${pct}%` }}
          >
            <span className="stamp-paper absolute inset-0" />
            <span
              className={`stamp-arch relative z-10 flex size-full items-center justify-center ${
                phase.isNight
                  ? "bg-[#221d48] text-[#fff6d6]"
                  : "bg-[#f4a236] text-[#fffdf5]"
              }`}
            >
              {phase.isNight ? (
                <svg viewBox="0 0 12 12" className="size-2.5 fill-current">
                  <path d="M7.5 1.8a4.2 4.2 0 1 0 3.7 6.2A3.6 3.6 0 0 1 7.5 1.8Z" />
                </svg>
              ) : (
                <svg viewBox="0 0 12 12" className="size-2.5 fill-current">
                  <circle cx="6" cy="6" r="2.7" />
                </svg>
              )}
            </span>
          </span>
        </div>

        <button
          type="button"
          data-sound-custom
          onClick={() => {
            playInterfaceSound("toggle")
            setProgress(0.88)
          }}
          title="Jump to Floodlit Night pitch"
          className={`cursor-pointer font-mono text-[11px] transition-colors ${
            phase.isNight
              ? "text-foreground"
              : "text-muted-foreground/70 hover:text-foreground"
          }`}
        >
          रात
        </button>
      </div>
    </div>
  )
}
