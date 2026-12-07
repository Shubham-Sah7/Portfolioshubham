"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { SectionReveal } from "@/components/portfolio/editorial-primitives"
import { playInterfaceSound } from "@/lib/interface-sounds"
import {
  buildContributionCalendar,
  type ContributionDay,
  type ContributionLevel,
  FALLBACK_GITHUB_CONTRIBUTIONS,
  formatContributionDate,
  type GitHubContributionPayload,
} from "@/lib/github-contributions"
import { PROFILE } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: "bg-black/[0.06] dark:bg-white/[0.07]",
  1: "bg-black/[0.24] dark:bg-white/[0.28]",
  2: "bg-black/[0.48] dark:bg-white/[0.52]",
  3: "bg-black/[0.72] dark:bg-white/[0.76]",
  4: "bg-black/[0.92] dark:bg-white/[0.95]",
}

const LEVELS: readonly ContributionLevel[] = [0, 1, 2, 3, 4]

export function GitHubActivitySection() {
  const [payload, setPayload] = React.useState<GitHubContributionPayload>(
    FALLBACK_GITHUB_CONTRIBUTIONS
  )
  const [activeDay, setActiveDay] = React.useState<ContributionDay | null>(null)
  const scrollerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/github/contributions?username=${encodeURIComponent(PROFILE.socials.github.handle)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubContributionPayload | null) => {
        if (data && Array.isArray(data.days) && data.days.length > 0) {
          setPayload(data)
        }
      })
      .catch(() => {
        // Keep snapshot data silently on abort or offline network
      })

    return () => controller.abort()
  }, [])

  // On narrow viewports, default scroll position to recent months on the right
  React.useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    if (window.innerWidth < 640 && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth
    }
  }, [payload.days.length])

  const { weeks, monthLabels } = React.useMemo(
    () => buildContributionCalendar(payload.days),
    [payload.days]
  )

  const monthByWeek = React.useMemo(() => {
    const map = new Map<number, string>()
    for (const item of monthLabels) {
      map.set(item.weekIndex, item.label)
    }
    return map
  }, [monthLabels])

  const statusText = activeDay
    ? `${activeDay.count === 0 ? "No" : activeDay.count} contribution${activeDay.count === 1 ? "" : "s"} on ${formatContributionDate(activeDay.date)}`
    : `${payload.totalContributions.toLocaleString()} contributions in the last year`

  return (
    <SectionReveal
      id="github-activity"
      className="mx-auto w-full max-w-[632px] px-6 pt-14 sm:pt-16"
    >
      <div className="border-y border-dashed border-border sm:border-x">
        {/* Top editorial serif header matching ramx.in dashed GitHub Activity band */}
        <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-border px-4 py-3 sm:px-5 sm:py-3.5">
          <h2
            style={{ fontFamily: "var(--studio-serif), Georgia, serif" }}
            className="text-[30px] font-normal leading-[1.04] tracking-[-0.01em] text-foreground sm:text-[34px]"
          >
            GitHub Activity
          </h2>
          <a
            href={PROFILE.socials.github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <span>@{payload.username}</span>
            <ArrowUpRight className="size-3 opacity-60" />
          </a>
        </div>

        {/* Monochrome contribution heatmap body */}
        <div className="px-4 py-4 sm:px-5 sm:py-5">
          <div
            ref={scrollerRef}
            className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onMouseLeave={() => setActiveDay(null)}
          >
            <div className="min-w-[508px] sm:min-w-0">
              {/* Month labels aligned to exact week columns */}
              <div
                aria-hidden="true"
                className="mb-1.5 grid h-3.5 gap-[2px]"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                }}
              >
                {weeks.map((_, weekIdx) => {
                  const label = monthByWeek.get(weekIdx)
                  return (
                    <div key={weekIdx} className="relative">
                      {label ? (
                        <span className="absolute left-0 top-0 whitespace-nowrap font-sans text-[11px] leading-none text-muted-foreground">
                          {label}
                        </span>
                      ) : null}
                    </div>
                  )
                })}
              </div>

              {/* 53-week x 7-day monochrome pixel grid */}
              <div
                role="grid"
                aria-label={`GitHub contributions graph for ${payload.username}`}
                className="grid gap-[2px]"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                }}
              >
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[2px]">
                    {week.map((day, dayIdx) =>
                      day ? (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => {
                            setActiveDay(day)
                            playInterfaceSound("tick")
                          }}
                          onFocus={() => setActiveDay(day)}
                          onBlur={() => setActiveDay(null)}
                          onClick={() => setActiveDay(day)}
                          aria-label={`${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${formatContributionDate(day.date)}`}
                          className={cn(
                            "aspect-square w-full cursor-pointer rounded-[2px] transition-[transform,box-shadow] duration-100 hover:z-10 hover:scale-110 hover:ring-1 hover:ring-foreground/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground",
                            LEVEL_CLASSES[day.level]
                          )}
                        />
                      ) : (
                        <span
                          key={`empty-${weekIdx}-${dayIdx}`}
                          aria-hidden="true"
                          className="aspect-square w-full"
                        />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Total contributions + Monochrome Less..More legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-muted-foreground">
            <span className="tabular-nums transition-colors duration-150">
              {statusText}
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <div className="flex items-center gap-[3px]" aria-hidden="true">
                {LEVELS.map((lvl) => (
                  <span
                    key={lvl}
                    className={cn("size-[9px] rounded-[2px]", LEVEL_CLASSES[lvl])}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  )
}
