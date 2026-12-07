"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useEffect, useRef } from "react"

import { usePortfolioEdition } from "@/components/portfolio-switcher/edition-provider"
import { PostageStamp } from "@/components/portfolio/postage-stamp"

export default function NotFound() {
  const { effectiveEdition } = usePortfolioEdition()
  const isStudio = effectiveEdition === "studio"
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isStudio) {
      document.body.classList.remove("page-404")
      return
    }
    document.body.classList.add("page-404")
    return () => document.body.classList.remove("page-404")
  }, [isStudio])

  useEffect(() => {
    if (isStudio) return

    const start = performance.now()
    const duration = 60 * 1000 // 1 minute
    const fromScale = 1
    const toScale = 1.3

    let raf: number
    const tick = (now: number) => {
      const elapsed = Math.min(now - start, duration)
      const progress = elapsed / duration
      const scale = fromScale + (toScale - fromScale) * progress
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(${scale})`
      }
      if (elapsed < duration) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isStudio])

  if (isStudio) {
    return (
      <div className="studio-root flex min-h-screen flex-col items-center justify-center bg-background px-6 font-sans text-foreground antialiased">
        <div className="w-full max-w-[420px]">
          <PostageStamp
            variant="chakra"
            size="hero"
            showCancellation
            className="mark-stamp mb-6"
          />

          <h1 className="font-heading text-[68px] font-medium leading-[0.95] tracking-[-0.04em] text-foreground">
            404
          </h1>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
            This page doesn&apos;t exist. Maybe it did and I deleted it.
          </p>

          <Link
            href="/?edition=studio"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back home</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <style>{`body { background: black !important; } footer { background: black !important; color: white !important; } footer a, footer span, footer p, footer h2 { color: white !important; } footer .border-t { border-color: #333 !important; } footer img { filter: invert(1) !important; } nav a, nav button, nav span { color: white !important; } nav img { filter: invert(1) !important; }`}</style>
      <div className="h-screen bg-black overflow-hidden relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ zIndex: 1 }}>
          <div className="flex flex-col items-center" style={{ fontFamily: 'SatishSans, sans-serif', fontSize: '8vw', lineHeight: '0.8' }}>
            <span className="glitch" data-text="4">4</span>
            <span className="glitch" data-text="0">0</span>
            <span className="glitch" data-text="4">4</span>
          </div>
        </div>
        <div ref={imgRef} className="absolute inset-0" style={{ zIndex: 2, transformOrigin: 'center center' }}>
          <Image
            src="/images/404-asset.png"
            alt="404"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </>
  )
}
