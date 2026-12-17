"use client"

import * as React from "react"
import Image from "next/image"
import { Check } from "lucide-react"

import {
  CHAPTER_STYLES,
  ChapterIntro,
  type ChapterStyles,
} from "@/components/portfolio/vity-case-study-chapters"
import {
  MotionRevealBlock,
  type CaseStudyTheme,
} from "@/components/portfolio/vity-interactive-widgets"
import { CaseStudyNumbers } from "@/components/portfolio/case-study-numbers"
import { ZUMLO_NUMBERS } from "@/lib/case-study-numbers"
import { cn } from "@/lib/utils"
import {
  ZUMLO_COMPARE,
  ZUMLO_PEOPLE,
  ZUMLO_SOLUTION,
  ZUMLO_WHY,
} from "@/lib/zumlo-case-study-chapters"

const SECTION = "scroll-mt-32 mt-24 space-y-10"
const LINK =
  "underline decoration-current/30 underline-offset-4 transition-colors"

function Dots({
  on,
  of,
  label,
  s,
  size,
}: {
  on: number
  of: number
  label: string
  s: ChapterStyles
  size: string
}) {
  return (
    <div role="img" aria-label={label} className="flex flex-wrap gap-1.5">
      {Array.from({ length: of }, (_, i) => (
        <span
          key={i}
          className={cn("rounded-full", size, i < on ? s.dotOn : s.dotOff)}
        />
      ))}
    </div>
  )
}

export function ZumloWhyChapter({ theme }: { theme: CaseStudyTheme }) {
  const s = CHAPTER_STYLES[theme]
  const d = ZUMLO_WHY
  return (
    <MotionRevealBlock id="why" className={SECTION}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />

      <figure className="max-w-[60ch] space-y-3">
        <blockquote className={s.h2}>“{d.quote}”</blockquote>
        <figcaption>
          <a
            href={d.quoteHref}
            target="_blank"
            rel="noreferrer"
            className={cn(s.body, s.link, LINK)}
          >
            {d.quoteBy}
          </a>
        </figcaption>
      </figure>

      <div className="space-y-5">
        <h3 className={s.h3}>{d.scaleHeading}</h3>
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {d.stats.map((stat) => (
            <div key={stat.claim} className="space-y-3">
              <Dots
                on={stat.on}
                of={stat.of}
                label={stat.value}
                s={s}
                size="size-5"
              />
              <div>
                <p className={s.big}>{stat.value}</p>
                <p className={s.strong}>{stat.claim}</p>
                <p className={cn(s.body, "mt-1")}>{stat.context}</p>
              </div>
              <a
                href={stat.href}
                target="_blank"
                rel="noreferrer"
                className={cn(s.small, s.link, LINK, "block")}
              >
                {stat.source}
              </a>
            </div>
          ))}
        </div>
        <p className={cn(s.lead, "max-w-[66ch]")}>
          {d.workforce}{" "}
          <a
            href={d.workforceHref}
            target="_blank"
            rel="noreferrer"
            className={cn(s.small, s.link, LINK)}
          >
            {d.workforceSource}
          </a>
        </p>
      </div>

      <CaseStudyNumbers s={s} data={ZUMLO_NUMBERS} />

      <div className="grid gap-10 md:grid-cols-2 md:gap-8">
        <div className="space-y-3">
          <h3 className={s.h3}>{d.monthHeading}</h3>
          <p className={s.lead}>{d.month}</p>
          <div className="max-w-[300px] pt-1">
            <Dots on={1} of={30} label={d.monthLabel} s={s} size="size-4" />
          </div>
          <p className={s.small}>{d.monthLabel}</p>
        </div>
        <div className="space-y-3">
          <h3 className={s.h3}>{d.nameHeading}</h3>
          <p className={s.lead}>{d.name}</p>
        </div>
      </div>
    </MotionRevealBlock>
  )
}

export function ZumloPeopleChapter({ theme }: { theme: CaseStudyTheme }) {
  const s = CHAPTER_STYLES[theme]
  const d = ZUMLO_PEOPLE
  return (
    <MotionRevealBlock id="people" className={SECTION}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />
      <div className="grid gap-4 md:grid-cols-3">
        {d.personas.map((p) => (
          <div key={p.name} className={cn(s.card, "flex flex-col gap-4 p-5")}>
            <div className="space-y-1">
              <p className={s.small}>{p.priority}</p>
              <h3 className={s.h3}>{p.name}</h3>
              <p className={s.body}>{p.who}</p>
            </div>
            <div>
              <h4 className={s.h4}>Goal</h4>
              <p className={s.body}>{p.goal}</p>
            </div>
            <div>
              <h4 className={s.h4}>Pain points</h4>
              <ul className={cn(s.body, "mt-1 list-disc space-y-1 pl-4")}>
                {p.pains.map((pain) => (
                  <li key={pain}>{pain}</li>
                ))}
              </ul>
            </div>
            <div className={cn("mt-auto border-t pt-3", s.line)}>
              <h4 className={s.h4}>What the design must do</h4>
              <p className={s.strong}>{p.need}</p>
            </div>
          </div>
        ))}
      </div>
    </MotionRevealBlock>
  )
}

export function ZumloSolutionChapter({
  theme,
  onOpenLightbox,
}: {
  theme: CaseStudyTheme
  onOpenLightbox: (src: string) => void
}) {
  const s = CHAPTER_STYLES[theme]
  const d = ZUMLO_SOLUTION
  return (
    <MotionRevealBlock id="solution" className={SECTION}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />

      <ol className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3">
        {d.steps.map((step) => (
          <li key={step.number} className="space-y-4">
            <button
              type="button"
              aria-label={`Zoom: ${step.screen.title}`}
              onClick={() => onOpenLightbox(step.screen.src)}
              className={cn(
                "block aspect-[375/812] w-full max-w-[230px] cursor-zoom-in overflow-hidden border focus-visible:ring-2 focus-visible:outline-none",
                s.shot,
                "rounded-[20px]"
              )}
            >
              <Image
                src={step.screen.src}
                alt={step.screen.alt}
                width={step.screen.width}
                height={step.screen.height}
                unoptimized
                className="h-full w-full object-cover object-top"
              />
            </button>
            <div className="max-w-[32ch] space-y-1.5">
              <h3 className={s.h3}>
                {step.number}. {step.title}
              </h3>
              <p className={s.strong}>{step.pain}</p>
              <p className={s.body}>{step.answer}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {d.goals.map((g) => (
          <div
            key={g.title}
            className={cn("space-y-1.5 border-t pt-4", s.line)}
          >
            <h3 className={s.h4}>{g.title}</h3>
            <p className={s.body}>{g.copy}</p>
          </div>
        ))}
      </div>

      <div className={cn(s.card, "space-y-2 p-5")}>
        <h3 className={s.h3}>{d.boundaryHeading}</h3>
        <p className={cn(s.lead, "max-w-[66ch]")}>{d.boundary}</p>
        <a
          href={d.helpHref}
          target="_blank"
          rel="noreferrer"
          className={cn(s.strong, LINK, "inline-block")}
        >
          {d.helpText}
        </a>
      </div>
    </MotionRevealBlock>
  )
}

export function ZumloCompareChapter({ theme }: { theme: CaseStudyTheme }) {
  const s = CHAPTER_STYLES[theme]
  const d = ZUMLO_COMPARE
  return (
    <MotionRevealBlock id="compare" className={SECTION}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />

      <div className="space-y-3">
        <div
          tabIndex={0}
          role="region"
          aria-label="Comparison of wellbeing apps, scrolls sideways on small screens"
          className={cn(s.card, "overflow-x-auto")}
        >
          <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
            <thead>
              <tr className={cn("border-b align-top", s.line)}>
                <th
                  scope="col"
                  className={cn(s.small, "w-[180px] px-4 py-3 font-normal")}
                >
                  What people need
                </th>
                {d.apps.map((app) => (
                  <th
                    key={app.name}
                    scope="col"
                    className="px-3 py-3 font-normal"
                  >
                    {app.href ? (
                      <a
                        href={app.href}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(s.h4, LINK)}
                      >
                        {app.name}
                      </a>
                    ) : (
                      <span className={s.h4}>{app.name}</span>
                    )}
                    <p className={s.small}>{app.focus}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={cn(i > 0 && "border-t", "align-top", s.line)}
                >
                  <th scope="row" className="px-4 py-3 font-normal">
                    <p className={s.strong}>{row.need}</p>
                    <p className={s.small}>{row.feature}</p>
                  </th>
                  {row.cells.map((cell, c) => (
                    <td key={d.apps[c].name} className="px-3 py-3">
                      <div
                        className={cn(
                          "flex items-start gap-1.5",
                          cell.yes ? s.strong : s.small
                        )}
                      >
                        {cell.yes ? (
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-3.5 shrink-0"
                          />
                        ) : null}
                        {cell.text}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={cn(s.small, "max-w-[80ch]")}>{d.note}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {d.differences.map((x) => (
          <div
            key={x.title}
            className={cn("space-y-1.5 border-t pt-4", s.line)}
          >
            <h3 className={s.h3}>{x.title}</h3>
            <p className={s.body}>{x.copy}</p>
          </div>
        ))}
      </div>

      <div className="max-w-[66ch] space-y-1.5">
        <h3 className={s.h3}>{d.strongerHeading}</h3>
        <p className={s.lead}>{d.stronger}</p>
      </div>
    </MotionRevealBlock>
  )
}
