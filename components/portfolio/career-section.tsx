import type * as React from "react"

import {
  SectionHeading,
  SectionReveal,
} from "@/components/portfolio/editorial-primitives"
import { CAREER, EDUCATION_AND_COMMUNITY } from "@/lib/portfolio-data"

const PHOOL_HUES = [
  "var(--hue-orange)",
  "var(--hue-pink)",
  "var(--hue-blue)",
  "var(--hue-green)",
]

function PhoolMarker({ color, index }: { color: string; index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="phool mt-[0.28em] size-3.5 shrink-0"
      style={{ color, "--i": index } as React.CSSProperties}
    >
      {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
        <ellipse
          key={deg}
          cx="8"
          cy="4.1"
          rx="2.6"
          ry="3.4"
          fill="currentColor"
          opacity={idx % 2 === 0 ? 1 : 0.55}
          transform={`rotate(${deg} 8 8)`}
        />
      ))}
      <circle cx="8" cy="8" r="2.4" fill="currentColor" />
      <circle cx="8" cy="8" r="1" fill="var(--phool-heart)" />
    </svg>
  )
}

function RailLotus({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="rail-lotus mt-[3px] size-3.5 shrink-0"
      style={{ "--i": index } as React.CSSProperties}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
        <path
          key={deg}
          d="M8 8C9.9 6.3 9.7 3 8 1C6.3 3 6.1 6.3 8 8Z"
          fill="var(--select)"
          opacity={idx % 2 === 0 ? 1 : 0.45}
          transform={`rotate(${deg} 8 8)`}
        />
      ))}
      <circle cx="8" cy="8" r="1.5" fill="var(--background)" />
    </svg>
  )
}

export function CareerSection() {
  return (
    <SectionReveal
      id="career"
      className="mx-auto w-full max-w-[632px] px-6 pt-16 sm:pt-20"
    >
      <SectionHeading
        number="05"
        label="Career"
        title="Career"
        stamp="surya"
        rightSlot={
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            2020 to Present
          </span>
        }
      />

      <div className="career-list flex flex-col gap-3">
        {CAREER.map((entry, entryIdx) => (
          <article
            key={`${entry.company}-${entry.duration}`}
            className="career-card relative grid gap-1.5 rounded-[16px] border border-border bg-surface p-1.5 sm:grid-cols-[248px_1fr]"
          >
            {/* Subtle twinkling light strip divider along desktop split */}
            <div
              aria-hidden="true"
              className="rail-lights pointer-events-none absolute inset-y-3 left-[252px] hidden w-[3px] sm:block"
            />

            <div className="career-side flex flex-col justify-between gap-4 p-4 sm:p-5">
              <div>
                <h3 className="font-heading text-[15.5px] font-medium tracking-[-0.01em] text-foreground">
                  {entry.company}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.58] text-muted-foreground">
                  {entry.summary}
                </p>
              </div>

              <div className="flex items-start gap-2.5 border-t border-border/70 pt-3">
                <RailLotus index={entryIdx} />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-foreground">
                    {entry.role}
                  </p>
                  <p className="mt-0.5 font-mono text-[11.5px] tabular-nums text-muted-foreground">
                    {entry.duration}
                    {entry.location ? ` · ${entry.location}` : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="career-panel rounded-[11px] border border-border bg-card p-4 hover:border-foreground/20 sm:p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                Some highlights
              </p>
              <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.56] text-muted-foreground">
                {entry.highlights.map((bullet, bIdx) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <PhoolMarker
                      color={PHOOL_HUES[bIdx % PHOOL_HUES.length]}
                      index={bIdx}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Education & Community */}
      <div className="mt-8">
        <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
          Education &amp; Community
        </p>
        <div className="divide-y divide-border border-y border-border">
          {EDUCATION_AND_COMMUNITY.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
            >
              <div className="min-w-0">
                <p className="font-heading text-[14.5px] font-medium text-foreground">
                  {item.title}
                </p>
                <p className="text-[13.5px] text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[11.5px] tabular-nums text-muted-foreground">
                {item.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  )
}
