"use client"

import * as React from "react"
import Image from "next/image"
import { PROFILE } from "@/lib/portfolio-data"
import { playInterfaceSound } from "@/lib/interface-sounds"

const SKY_START_HOUR = 9
const SKY_END_HOUR = 19
const SKY_SPAN_HOURS = SKY_END_HOUR - SKY_START_HOUR

/** Maps current IST hour onto our 9:00 AM (0.0) .. 7:00 PM (1.0) rail */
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

  if (hour >= SKY_START_HOUR && hour <= SKY_END_HOUR) {
    return Number(((hour - SKY_START_HOUR) / SKY_SPAN_HOURS).toFixed(3))
  }
  if (hour >= 6 && hour < SKY_START_HOUR) {
    return 0
  }
  // Evening/nighttime defaults cleanly to floodlit stadium (7 PM end)
  return 0.96
}

/** Converts slider progress [0..1] linearly into 9:00 AM .. 7:00 PM clock string */
function formatSkyClock(progress: number): {
  clock: string
  hour24: number
} {
  const clamped = Math.min(1, Math.max(0, progress))
  const totalMinutes = Math.round(
    SKY_START_HOUR * 60 + clamped * SKY_SPAN_HOURS * 60
  )
  const hour24 = Math.floor(totalMinutes / 60)
  const minute = totalMinutes % 60
  const period = hour24 >= 12 ? "PM" : "AM"
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
  return {
    clock: `${hour12}:${String(minute).padStart(2, "0")} ${period}`,
    hour24: hour24 + minute / 60,
  }
}

function getSkyPhase(progress: number): {
  label: string
  clock: string
  isNight: boolean
} {
  const { clock } = formatSkyClock(progress)
  if (progress < 0.25) {
    return { label: "Morning pitch", clock, isNight: false }
  }
  if (progress < 0.56) {
    return { label: "Daylight", clock, isNight: false }
  }
  if (progress < 0.78) {
    return { label: "Golden hour", clock, isNight: false }
  }
  return { label: "Floodlights", clock, isNight: true }
}

// Star locations matching upper sky band above treeline (normalized)
const TWINKLE_STARS = [
  { x: 0.24, y: 0.14, phase: 0.2, r: 1.5 },
  { x: 0.28, y: 0.2, phase: 1.4, r: 1.1 },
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
  const [progress, setProgress] = React.useState<number>(0.96)
  const [manualOverride, setManualOverride] = React.useState(false)
  const manualOverrideRef = React.useRef(false)
  const railRef = React.useRef<HTMLDivElement>(null)
  const fxCanvasRef = React.useRef<HTMLCanvasElement>(null)
  const draggingRef = React.useRef(false)

  // Initialize from current IST time on mount and keep synced only when not manually overridden
  React.useEffect(() => {
    setProgress(getInitialSkyProgress(new Date()))
    const id = setInterval(() => {
      if (!manualOverrideRef.current && !draggingRef.current) {
        setProgress(getInitialSkyProgress(new Date()))
      }
    }, 15000)
    return () => clearInterval(id)
  }, [])

  // Blend daylight -> sunset glow -> floodlit night pitch smoothly from 9 AM to 7 PM
  const nightMix = Math.min(1, Math.max(0, (progress - 0.52) / 0.36))
  const duskGlow = Math.sin(
    Math.min(1, Math.max(0, (progress - 0.42) / 0.44)) * Math.PI
  )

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
          grad.addColorStop(
            0,
            `rgba(255, 232, 165, ${(floodOpacity * 1.15).toFixed(3)})`
          )
          grad.addColorStop(
            0.45,
            `rgba(255, 196, 95, ${(floodOpacity * 0.45).toFixed(3)})`
          )
          grad.addColorStop(1, "rgba(255, 180, 80, 0)")
          ctx.fillStyle = grad
          ctx.fillRect(tower.x - 64, tower.y - 64, 128, 128)
        }

        // Crisp 2x2 pixel twinkling stars in the upper night sky
        const starStrength = Math.max(0, (nightMix - 0.35) / 0.65)
        if (starStrength > 0) {
          for (const st of TWINKLE_STARS) {
            const twinkle =
              0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.4 + st.phase))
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
    manualOverrideRef.current = true
    setManualOverride(true)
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

      {/* Interactive 9 AM → 7 PM Scrubber Dial */}
      <div className="mt-2.5 flex w-full max-w-[360px] items-center gap-3 px-2 select-none">
        <button
          type="button"
          data-sound-custom
          onClick={() => {
            playInterfaceSound("toggle")
            manualOverrideRef.current = true
            setManualOverride(true)
            setProgress(0)
          }}
          title="Jump to 9:00 AM Daylight pitch"
          className={`shrink-0 cursor-pointer whitespace-nowrap font-mono text-[11px] transition-colors ${
            !phase.isNight
              ? "text-foreground"
              : "text-muted-foreground/70 hover:text-foreground"
          }`}
        >
          9 AM
        </button>

        <div
          ref={railRef}
          role="slider"
          tabIndex={0}
          aria-label="Time of day in the football pitch scene, 9 AM to 7 PM"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          aria-valuetext={`${phase.clock}, ${phase.label}`}
          title={`${phase.clock}: drag or click to scrub 9 AM to 7 PM`}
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
              manualOverrideRef.current = true
              setManualOverride(true)
              setProgress((p) => Number(Math.min(1, p + 0.04).toFixed(3)))
            }
            if (e.key === "ArrowLeft") {
              playInterfaceSound("tick")
              manualOverrideRef.current = true
              setManualOverride(true)
              setProgress((p) => Number(Math.max(0, p - 0.04).toFixed(3)))
            }
          }}
          className="relative h-8 flex-1 cursor-ew-resize touch-none outline-none focus-visible:ring-1 focus-visible:ring-foreground/40"
        >
          {/* Colored sky-spectrum tick rail matching 9 AM → Golden Hour → 7 PM */}
          <div className="sky-rail absolute inset-x-0 top-1/2 h-3 -translate-y-1/2" />

          {/* Clean sun/moon pill scrubber thumb */}
          <span
            className="pointer-events-none absolute top-1/2 flex h-6 w-[20px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[6px] border border-border/90 bg-card p-[2px] shadow-sm transition-[left] duration-75 ease-out"
            style={{ left: `${pct}%` }}
          >
            <span
              className={`flex size-full items-center justify-center rounded-[4px] ${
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
            manualOverrideRef.current = true
            setManualOverride(true)
            setProgress(1)
          }}
          title="Jump to 7:00 PM Floodlit pitch"
          className={`shrink-0 cursor-pointer whitespace-nowrap font-mono text-[11px] transition-colors ${
            phase.isNight
              ? "text-foreground"
              : "text-muted-foreground/70 hover:text-foreground"
          }`}
        >
          7 PM
        </button>
      </div>

      {/* Live updating pitch clock readout */}
      <div className="mt-1 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.04em] text-muted-foreground">
        <span data-sky-clock className="tabular-nums text-foreground/85">
          {phase.clock}
        </span>
        <span aria-hidden="true" className="opacity-45">
          ·
        </span>
        <span>{phase.label}</span>
        {manualOverride ? (
          <button
            type="button"
            data-sound-custom
            onClick={() => {
              playInterfaceSound("toggle")
              manualOverrideRef.current = false
              setManualOverride(false)
              setProgress(getInitialSkyProgress(new Date()))
            }}
            className="ml-1 cursor-pointer underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
          >
            Sync
          </button>
        ) : null}
      </div>
    </div>
  )
}
