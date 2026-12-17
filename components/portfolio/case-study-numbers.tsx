"use client"

import * as React from "react"

import type { ChapterStyles } from "@/components/portfolio/vity-case-study-chapters"
import type {
  CaseStudyNumbersData,
  NumberBar,
  NumberSource,
} from "@/lib/case-study-numbers"
import { cn } from "@/lib/utils"

function Source({ s, source }: { s: ChapterStyles; source: NumberSource }) {
  return (
    <a
      href={source.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        s.small,
        s.link,
        "inline-block underline decoration-current/30 underline-offset-4 transition-colors"
      )}
    >
      {source.label}
    </a>
  )
}

/** Bars share one scale: the longest bar is the biggest number in the group. */
function Bars({ s, bars }: { s: ChapterStyles; bars: readonly NumberBar[] }) {
  const max = Math.max(...bars.map((bar) => bar.amount))
  return (
    <ul className="space-y-5">
      {bars.map((bar) => (
        <li key={bar.label} className="space-y-1.5">
          <p className={s.big}>{bar.value}</p>
          <div aria-hidden="true" className={cn("h-2 rounded-r-[4px]", s.dotOff)}>
            <div
              className={cn("h-full rounded-r-[4px]", s.dotOn)}
              style={{ width: `${(bar.amount / max) * 100}%` }}
            />
          </div>
          <p className={s.strong}>{bar.label}</p>
          {bar.source && <Source s={s} source={bar.source} />}
        </li>
      ))}
    </ul>
  )
}

export function CaseStudyNumbers({
  s,
  data,
}: {
  s: ChapterStyles
  data: CaseStudyNumbersData
}) {
  const { people, market, fact, fit } = data
  return (
    <div className="space-y-6">
      <div className="max-w-[66ch] space-y-1.5">
        <h3 className={s.h3}>{data.heading}</h3>
        <p className={s.lead}>{data.lead}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className={cn(s.card, "space-y-5 p-5")}>
          <h4 className={s.h4}>{people.heading}</h4>
          <Bars s={s} bars={people.bars} />
          <p className={s.body}>{people.note}</p>
        </div>

        <div className={cn(s.card, "flex flex-col gap-5 p-5")}>
          <h4 className={s.h4}>{market.heading}</h4>
          <Bars s={s} bars={market.bars} />
          <div className="space-y-1.5">
            <p className={s.strong}>{market.growth}</p>
            <p className={s.body}>{market.note}</p>
          </div>
          <div className={cn("mt-auto space-y-1.5 border-t pt-5", s.line)}>
            <p className={s.big}>{fact.value}</p>
            <p className={s.strong}>{fact.claim}</p>
            <p className={s.body}>{fact.context}</p>
            <Source s={s} source={fact.source} />
          </div>
        </div>
      </div>

      <div className="max-w-[66ch] space-y-1.5">
        <h4 className={s.h4}>{fit.heading}</h4>
        <p className={s.lead}>{fit.copy}</p>
      </div>
    </div>
  )
}
