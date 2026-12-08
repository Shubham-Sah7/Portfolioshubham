"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react"

import {
  SectionHeading,
  SectionReveal,
} from "@/components/portfolio/editorial-primitives"
import { DESIGN_PROPOSALS } from "@/lib/portfolio-data"

export function SandboxSection() {
  const [symitaHovered, setSymitaHovered] = React.useState(false)
  const [symitaPinned, setSymitaPinned] = React.useState(false)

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

  return (
    <SectionReveal
      id="sandbox"
      className="mx-auto w-full max-w-[632px] px-6 pt-16 sm:pt-20"
    >
      <SectionHeading
        number="03"
        label="Experiments & Visuals"
        title="From my sandbox"
      />

      {/* 2-Card Minimal Visual & Interactive Row */}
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

        {/* 2. Interactive Sketchpad (Footer Playground inspired) */}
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

        {/* Soft fade curtain + centered Explore all CTA without overlapping copy */}
        <div className="pointer-events-none absolute inset-x-0 bottom-12 h-14 bg-gradient-to-t from-background/95 to-transparent" />
        <div className="relative z-10 mt-4 flex justify-center">
          <Link
            href="/sandbox"
            className="group/explore inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore all</span>
            <ArrowRight className="size-3.5 transition-transform duration-150 group-hover/explore:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </SectionReveal>
  )
}
