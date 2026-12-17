"use client"

import * as React from "react"
import { ArrowDown, Plus } from "lucide-react"

import type { ChapterStyles } from "@/components/portfolio/vity-case-study-chapters"
import type { SummaryItem } from "@/lib/case-study-summary"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { cn } from "@/lib/utils"

/** The whole case study in four lines. Each one jumps to its chapter. */
export function ShortVersion({
  s,
  items,
}: {
  s: ChapterStyles
  items: readonly SummaryItem[]
}) {
  const [allOpen, setAllOpen] = React.useState(false)

  const jumpTo = (id: string) => {
    playInterfaceSound("tick")
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    })
  }

  const toggleAll = () => {
    playInterfaceSound("tick")
    const next = !allOpen
    document
      .querySelectorAll<HTMLDetailsElement>("details[data-case-detail]")
      .forEach((el) => {
        el.open = next
      })
    setAllOpen(next)
  }

  return (
    <section aria-label="The short version" className="space-y-4 py-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className={s.h3}>The short version</h2>
        <button
          type="button"
          aria-pressed={allOpen}
          onClick={toggleAll}
          className={cn(
            s.body,
            s.link,
            "cursor-pointer underline decoration-current/30 underline-offset-4"
          )}
        >
          {allOpen ? "Close all details" : "Open all details"}
        </button>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => jumpTo(item.id)}
              className={cn(
                s.card,
                "flex h-full w-full cursor-pointer flex-col gap-2 p-4 text-left transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none"
              )}
            >
              <span
                className={cn(
                  s.label,
                  "flex items-center justify-between gap-2"
                )}
              >
                {item.label}
                <ArrowDown aria-hidden="true" className="size-3" />
              </span>
              <span className={cn(s.h4, "leading-snug")}>{item.line}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Extra detail, closed by default so the page stays easy to scan. */
export function MoreDetail({
  s,
  label,
  hint,
  children,
}: {
  s: ChapterStyles
  label: string
  hint: string
  children: React.ReactNode
}) {
  return (
    <details data-case-detail className={cn("group/detail border-y", s.line)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 space-y-0.5">
          <h3 className={s.h3}>{label}</h3>
          <p className={s.body}>{hint}</p>
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full border",
            s.line,
            s.strong
          )}
        >
          <Plus className="size-4 transition-transform duration-200 group-open/detail:rotate-45 motion-reduce:transition-none" />
        </span>
      </summary>
      <div className="space-y-8 pt-3 pb-8">{children}</div>
    </details>
  )
}
