"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react"

import {
  LightboxImage,
  LightboxModal,
  SectionHeading,
  SectionReveal,
} from "@/components/portfolio/editorial-primitives"
import { DESIGN_PROPOSALS } from "@/lib/portfolio-data"

const LIGHTBOX_ASSETS: LightboxImage[] = [
  {
    src: "/images/Visuals/symita-V/symita-grid.png",
    width: 1024,
    height: 1024,
    alt: "Symita logo construction grid diagram",
    title: "Symita: Logo Construction",
    caption: "Geometric grid and proportional mark geometry",
    invertInDark: true,
  },
  {
    src: "/images/Visuals/symita-V/symita-pink.png",
    width: 1314,
    height: 270,
    alt: "Symita pink wordmark",
    title: "Symita: Primary Wordmark",
    caption: "Primary brand typography lockup",
    backdrop: "paper",
  },
  {
    src: "/images/Visuals/symita-V/symita-blue.png",
    width: 1367,
    height: 281,
    alt: "Symita blue wordmark",
    title: "Symita: Monochrome & Dark Ink Lockup",
    caption: "Secondary identity contrast treatment",
    backdrop: "paper",
  },
  {
    src: "/images/HomeImages/color-wheel.webp",
    width: 320,
    height: 320,
    alt: "Color Recall Lab wheel",
    title: "Color Recall Lab",
    caption:
      "Humans can’t reliably recall colors. Five-color memory test experiment.",
  },
]

export function SandboxSection() {
  const [symitaHovered, setSymitaHovered] = React.useState(false)
  const [symitaPinned, setSymitaPinned] = React.useState(false)
  const [adamProgress, setAdamProgress] = React.useState(0.25)
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)
  const [wordmarkBlue, setWordmarkBlue] = React.useState(false)

  const showGreen = symitaPinned || symitaHovered

  // Lightweight mini HiDPI drawing canvas inspired by Shubham's Footer Playground
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const isDrawingRef = React.useRef(false)
  const lastPtRef = React.useRef<{ x: number; y: number } | null>(null)
  const [hasStroke, setHasStroke] = React.useState(false)

  const syncCanvasDpr = React.useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const targetW = Math.max(1, Math.round(rect.width * dpr))
    const targetH = Math.max(1, Math.round(rect.height * dpr))

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
    }

    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    return ctx
  }, [])

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  const getStrokeColor = () =>
    document.documentElement.classList.contains("dark") ? "#ededed" : "#111111"

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.setPointerCapture(e.pointerId)
    const ctx = syncCanvasDpr()
    const pt = getCanvasPoint(e)
    isDrawingRef.current = true
    lastPtRef.current = pt
    setHasStroke(true)

    if (ctx) {
      ctx.fillStyle = getStrokeColor()
      ctx.beginPath()
      ctx.arc(pt.x, pt.y, 1.1, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !lastPtRef.current) return

    const pt = getCanvasPoint(e)
    ctx.strokeStyle = getStrokeColor()
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y)
    ctx.lineTo(pt.x, pt.y)
    ctx.stroke()
    lastPtRef.current = pt
  }

  const handlePointerUp = () => {
    isDrawingRef.current = false
    lastPtRef.current = null
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (canvas && ctx) {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setHasStroke(false)
    }
  }

  const gapInches = Math.max(0, (1 - adamProgress) * 8.2).toFixed(1)
  const handsClose = adamProgress > 0.88

  return (
    <SectionReveal
      id="sandbox"
      className="mx-auto w-full max-w-[632px] px-6 pt-16 sm:pt-20"
    >
      <SectionHeading
        number="03"
        label="Experiments & Visuals"
        title="From my sandbox"
        stamp="compass"
      />

      {/* 2x2 Minimal Visual & Interactive Gallery */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* 1. Symita Brand Mark (Hover preview / Click lock) */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-border bg-card">
          <button
            type="button"
            onMouseEnter={() => setSymitaHovered(true)}
            onMouseLeave={() => setSymitaHovered(false)}
            onClick={() => setSymitaPinned((v) => !v)}
            aria-pressed={symitaPinned}
            aria-label="Toggle Symita brand mark variation"
            className="relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center bg-[#121024] p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
          >
            <Image
              src={
                showGreen
                  ? "/images/Visuals/symita-V/symita-logomark-06.png"
                  : "/images/Visuals/symita-V/symita-icon.png"
              }
              alt={showGreen ? "Symita green brand mark" : "Symita pink brand mark"}
              width={showGreen ? 418 : 270}
              height={showGreen ? 418 : 270}
              className="h-24 w-24 object-contain transition-transform duration-300 ease-out hover:scale-105"
            />
            <span className="absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.06em] text-white/65">
              {symitaPinned
                ? "Locked · Green"
                : symitaHovered
                  ? "Preview · Click to lock"
                  : "Hover or Click"}
            </span>
          </button>
          <div className="flex items-center justify-between border-t border-border px-3.5 py-2.5">
            <div>
              <p className="font-heading text-[13.5px] font-medium text-foreground">
                Symita Brand Mark
              </p>
              <p className="text-[12px] text-muted-foreground">
                Visual identity logomark exploration
              </p>
            </div>
            <span className="font-mono text-[10.5px] text-muted-foreground">
              01
            </span>
          </div>
        </div>

        {/* 2. Symita Grid & Wordmarks */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-border bg-card">
          <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-white dark:bg-[#141414]">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="flex flex-1 cursor-zoom-in items-center justify-center overflow-hidden px-4 pt-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground/25"
              aria-label="Enlarge Symita construction grid"
            >
              <Image
                src="/images/Visuals/symita-V/symita-grid.png"
                alt="Symita logo construction grid diagram"
                width={1024}
                height={1024}
                className="max-h-[124px] w-auto object-contain transition-transform duration-200 hover:scale-[1.03] dark:invert"
              />
            </button>
            <div className="flex w-full items-center justify-between border-t border-border bg-[#fafafa] px-3.5 py-2">
              <button
                type="button"
                onClick={() => setLightboxIdx(wordmarkBlue ? 2 : 1)}
                className="cursor-zoom-in rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/30"
                aria-label="Inspect Symita wordmark"
              >
                <Image
                  src={
                    wordmarkBlue
                      ? "/images/Visuals/symita-V/symita-blue.png"
                      : "/images/Visuals/symita-V/symita-pink.png"
                  }
                  alt="Symita wordmark"
                  width={wordmarkBlue ? 1367 : 1314}
                  height={wordmarkBlue ? 281 : 270}
                  className="h-3.5 w-auto object-contain"
                />
              </button>
              <button
                type="button"
                onClick={() => setWordmarkBlue((v) => !v)}
                className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.06em] text-[#575757] underline decoration-[#d4d4d0] underline-offset-2 hover:text-[#111111]"
              >
                {wordmarkBlue ? "Pink" : "Blue"}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border px-3.5 py-2.5">
            <div>
              <p className="font-heading text-[13.5px] font-medium text-foreground">
                Symita Grid &amp; Type
              </p>
              <p className="text-[12px] text-muted-foreground">
                Logo construction &amp; wordmark lockup
              </p>
            </div>
            <span className="font-mono text-[10.5px] text-muted-foreground">
              02
            </span>
          </div>
        </div>

        {/* 3. Creation of Adam Interactive Study */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-border bg-card">
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = (e.clientX - rect.left) / rect.width
              setAdamProgress(Math.min(1, Math.max(0, ratio)))
            }}
            className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-surface p-3"
          >
            <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>LAB EXP. 07</span>
              <span className="tabular-nums">
                {handsClose ? "SPARK LIFE" : `${gapInches} IN GAP`}
              </span>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden">
              <div className="relative flex h-28 w-1/2 items-center justify-end overflow-hidden">
                <Image
                  src="/images/lab/hand_god_sketch.png"
                  alt="Hand of God sketch"
                  width={1024}
                  height={1024}
                  style={{
                    transform: `translateX(${(adamProgress - 0.15) * 14}px)`,
                  }}
                  className="aspect-square h-full w-auto object-contain brightness-[1.09] contrast-[1.18] mix-blend-multiply transition-transform duration-75 dark:brightness-[1.1] dark:contrast-[1.22] dark:invert dark:mix-blend-screen"
                />
              </div>
              <div className="relative flex h-28 w-1/2 items-center justify-start overflow-hidden">
                <Image
                  src="/images/lab/hand_adam_sketch.png"
                  alt="Hand of Adam sketch"
                  width={1024}
                  height={1024}
                  style={{
                    clipPath: "inset(0 0 0 13.5%)",
                    transform: `translateX(${-(adamProgress - 0.15) * 14}px)`,
                  }}
                  className="-ml-[13.5%] aspect-square h-full w-auto object-contain brightness-[1.09] contrast-[1.18] mix-blend-multiply transition-transform duration-75 dark:brightness-[1.1] dark:contrast-[1.22] dark:invert dark:mix-blend-screen"
                />
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={adamProgress}
              onChange={(e) => setAdamProgress(parseFloat(e.target.value))}
              aria-label="Align Creation of Adam sketch hands"
              className="h-1 w-full cursor-ew-resize accent-foreground"
            />
          </div>
          <div className="flex items-center justify-between border-t border-border px-3.5 py-2.5">
            <div>
              <p className="font-heading text-[13.5px] font-medium text-foreground">
                Creation of Adam
              </p>
              <p className="text-[12px] text-muted-foreground">
                Move pointer or drag to align
              </p>
            </div>
            <Link
              href="/lab/creation"
              aria-label="Open full Creation of Adam experiment"
              className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-muted-foreground hover:text-foreground"
            >
              <span>Live</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>

        {/* 4. Interactive Sketchpad (Footer Playground inspired) */}
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-border bg-card">
          <div
            className="relative aspect-[4/3] w-full bg-card"
            style={{
              backgroundImage:
                "radial-gradient(var(--dot-grid) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            <canvas
              ref={canvasRef}
              width={480}
              height={360}
              aria-label="Interactive ink sketchpad, draw with mouse or touch"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="size-full cursor-crosshair touch-none"
            />
            {!hasStroke ? (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-[11px] text-muted-foreground/75">
                Draw here to sketch
              </span>
            ) : null}
            {hasStroke ? (
              <button
                type="button"
                onClick={clearCanvas}
                aria-label="Clear sketch"
                className="absolute right-2.5 top-2.5 inline-flex h-6 cursor-pointer items-center gap-1 rounded-[6px] border border-border bg-card px-2 font-mono text-[10px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <RotateCcw className="size-2.5" />
                <span>Clear</span>
              </button>
            ) : null}
          </div>
          <div className="flex items-center justify-between border-t border-border px-3.5 py-2.5">
            <div>
              <p className="font-heading text-[13.5px] font-medium text-foreground">
                Drawing Playground
              </p>
              <p className="text-[12px] text-muted-foreground">
                Quick sketch or open full lab
              </p>
            </div>
            <Link
              href="/lab/playground"
              aria-label="Open full Drawing Playground"
              className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-muted-foreground hover:text-foreground"
            >
              <span>Full</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Design Proposals — Faded editorial rows with floating Explore all pill */}
      <div className="relative mt-6">
        <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
          Design Proposals &amp; Explorations
        </p>
        <div className="divide-y divide-border border-y border-border">
          {DESIGN_PROPOSALS.map((proposal) => (
            <a
              key={proposal.title}
              href={proposal.href}
              target="_blank"
              rel="noreferrer"
              className="group/prop flex items-start justify-between gap-4 py-3.5 transition-colors hover:bg-surface/60 sm:px-2"
            >
              <div className="min-w-0">
                <p className="font-heading text-[15px] font-medium text-foreground underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 group-hover/prop:decoration-foreground/50">
                  {proposal.title}
                </p>
                <p className="mt-0.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                  {proposal.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1 pt-0.5 font-mono text-[11px] text-muted-foreground group-hover/prop:text-foreground">
                <span>{proposal.tag}</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover/prop:-translate-y-[1px] group-hover/prop:translate-x-[1px]" />
              </div>
            </a>
          ))}
        </div>

        {/* Soft fade curtain + centered pill CTA matching kshv.me sandbox */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background via-background/85 to-transparent" />
        <div className="relative z-10 -mt-5 flex justify-center">
          <Link
            href="/sandbox"
            className="group/explore inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore all</span>
            <ArrowRight className="size-3.5 transition-transform duration-150 group-hover/explore:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <LightboxModal
        items={LIGHTBOX_ASSETS}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </SectionReveal>
  )
}
