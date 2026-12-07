"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

import {
  usePortfolioEdition,
  type PortfolioEdition,
} from "@/components/portfolio-switcher/edition-provider"
import { playInterfaceSound } from "@/lib/interface-sounds"

const EDITIONS: {
  id: PortfolioEdition
  code: string
  label: string
  title: string
}[] = [
  {
    id: "classic",
    code: "01",
    label: "Classic",
    title: "Switch to Classic Editorial Portfolio",
  },
  {
    id: "studio",
    code: "02",
    label: "Studio",
    title: "Switch to Minimal Studio Portfolio",
  },
]

export function PortfolioSwitcher() {
  const pathname = usePathname()
  const { effectiveEdition, switchEdition, isTransitioning } =
    usePortfolioEdition()

  // Keep specialized fullscreen interactive labs and proposals distraction-free
  if (
    pathname?.startsWith("/proposals") ||
    pathname === "/lab/playground" ||
    pathname === "/lab/walkman"
  ) {
    return null
  }

  const isStudio = effectiveEdition === "studio"

  return (
    <div
      data-oneko-dodge
      className="fixed bottom-5 left-1/2 z-[10020] -translate-x-1/2 select-none sm:bottom-6"
      role="navigation"
      aria-label="Portfolio edition switcher"
    >
      <div
        role="tablist"
        aria-label="Choose portfolio edition"
        className={`relative flex items-center gap-1 p-1 transition-all duration-300 ${
          isStudio
            ? "rounded-full border border-border bg-card/90 shadow-[0_8px_28px_rgba(0,0,0,0.08)] backdrop-blur-md dark:shadow-[0_10px_32px_rgba(0,0,0,0.5)]"
            : "rounded-none border-[1.5px] border-zinc-300/90 bg-[#FEFBF4]/90 shadow-[0_8px_28px_rgba(0,0,0,0.08)] backdrop-blur-md"
        }`}
      >
        {/* Architectural corner squares when in Classic mode */}
        {!isStudio ? (
          <>
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-1 -left-1 h-1.5 w-1.5 bg-zinc-400/80"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-1 -right-1 h-1.5 w-1.5 bg-zinc-400/80"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-1 -left-1 h-1.5 w-1.5 bg-zinc-400/80"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-1 -right-1 h-1.5 w-1.5 bg-zinc-400/80"
            />
          </>
        ) : null}

        {EDITIONS.map((item) => {
          const active = effectiveEdition === item.id

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={isTransitioning}
              title={item.title}
              data-sound-custom
              onClick={() => {
                playInterfaceSound("toggle")
                switchEdition(item.id)
              }}
              className={`group relative flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.04em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 sm:px-3.5 sm:text-[11.5px] ${
                isStudio ? "rounded-full font-mono" : "rounded-none"
              } ${
                active
                  ? isStudio
                    ? "bg-foreground text-background font-medium shadow-xs"
                    : "bg-zinc-950 text-[#FEFBF4] font-normal"
                  : isStudio
                    ? "text-muted-foreground hover:text-foreground hover:bg-surface/80"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/45"
              }`}
              style={
                !isStudio
                  ? { fontFamily: "geistPixel, monospace" }
                  : undefined
              }
            >
              <span className="opacity-55 tabular-nums">
                {item.code}
              </span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
