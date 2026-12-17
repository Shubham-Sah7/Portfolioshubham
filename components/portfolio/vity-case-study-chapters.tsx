"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowUpRight, Check } from "lucide-react"

import {
  MotionRevealBlock,
  type CaseStudyTheme,
} from "@/components/portfolio/vity-interactive-widgets"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { cn } from "@/lib/utils"
import {
  VITY_GOALS,
  VITY_PROBLEM,
  VITY_SOLUTION,
  VITY_USERS,
  type VityCrop,
} from "@/lib/vity-case-study-chapters"
import { MoreDetail } from "@/components/portfolio/case-study-scan"
import { CaseStudyNumbers } from "@/components/portfolio/case-study-numbers"
import { VITY_NUMBERS } from "@/lib/case-study-numbers"
import type { VityScreenshot } from "@/lib/vity-case-study-data"

export const CHAPTER_STYLES = {
  studio: {
    section: "mt-16 space-y-10 pt-2",
    label:
      "font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground",
    h2: "font-sans text-[23px] font-medium tracking-[-0.02em] text-foreground",
    h3: "font-sans text-[18px] font-medium tracking-[-0.015em] text-foreground",
    h4: "font-sans text-[15px] font-medium text-foreground",
    big: "font-sans text-[28px] font-medium tracking-[-0.02em] text-foreground",
    lead: "text-[14.5px] leading-[1.64] text-muted-foreground",
    body: "text-[13px] leading-[1.55] text-muted-foreground",
    strong: "text-[13px] leading-[1.55] text-foreground",
    small: "text-[11.5px] leading-[1.5] text-muted-foreground",
    card: "rounded-[8px] border border-border bg-surface",
    line: "border-border",
    dotOn: "bg-foreground",
    dotOff: "bg-foreground/15",
    shot: "rounded-[8px] border-border focus-visible:ring-foreground/25",
    link: "hover:text-foreground",
  },
  classic: {
    section: "mb-16 mt-20 space-y-10 sm:mb-20",
    label:
      "text-[11px] font-semibold uppercase tracking-widest text-orange-600",
    h2: "text-2xl font-light leading-tight tracking-tight text-zinc-950 sm:text-3xl",
    h3: "text-xl font-light tracking-tight text-zinc-950",
    h4: "text-base font-light text-zinc-950",
    big: "text-3xl font-light tracking-tight text-zinc-950",
    lead: "text-sm font-light leading-relaxed text-zinc-600 sm:text-base",
    body: "text-xs font-light leading-relaxed text-zinc-600 sm:text-[13px]",
    strong: "text-xs leading-relaxed text-zinc-950 sm:text-[13px]",
    small: "text-[11px] leading-relaxed text-zinc-500",
    card: "rounded-[6px] border border-zinc-200 bg-white",
    line: "border-zinc-200",
    dotOn: "bg-orange-600",
    dotOff: "bg-zinc-200",
    shot: "rounded-[6px] border-zinc-200 focus-visible:ring-zinc-900",
    link: "hover:text-zinc-950",
  },
} as const

export type ChapterStyles = (typeof CHAPTER_STYLES)[CaseStudyTheme]

export function ChapterIntro({
  s,
  label,
  heading,
  lead,
}: {
  s: ChapterStyles
  label: string
  heading: string
  lead: string
}) {
  return (
    <div className="max-w-[66ch] space-y-2">
      <p className={s.label}>{label}</p>
      <h2 className={s.h2}>{heading}</h2>
      <p className={s.lead}>{lead}</p>
    </div>
  )
}

/** 100 dots, one per person in a hundred. */
function PeopleGrid({ share, s }: { share: number; s: ChapterStyles }) {
  return (
    <div
      role="img"
      aria-label={`${share} of 100 people`}
      className="grid w-full max-w-[220px] grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px]"
    >
      {Array.from({ length: 100 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "aspect-square rounded-full",
            i < share ? s.dotOn : s.dotOff
          )}
        />
      ))}
    </div>
  )
}

export function VityProblemChapter({ theme }: { theme: CaseStudyTheme }) {
  const s = CHAPTER_STYLES[theme]
  const d = VITY_PROBLEM
  return (
    <MotionRevealBlock id="problem" className={s.section}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />

      <CaseStudyNumbers s={s} data={VITY_NUMBERS} />

      <MoreDetail s={s} label={d.scaleHeading} hint={d.scaleHint}>
        <div className="space-y-4">
          <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {d.stats.map((stat) => (
              <div key={stat.claim} className="space-y-3">
                <PeopleGrid share={stat.share} s={s} />
                <div>
                  <p className={s.big}>{stat.value}</p>
                  <p className={s.strong}>{stat.claim}</p>
                  <p className={cn(s.body, "mt-1")}>{stat.context}</p>
                </div>
                <a
                  href={stat.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    s.small,
                    s.link,
                    "block underline decoration-current/30 underline-offset-4 transition-colors"
                  )}
                >
                  {stat.source}
                </a>
              </div>
            ))}
          </div>
          <p className={cn(s.small, "max-w-[72ch]")}>{d.caveat}</p>
        </div>
      </MoreDetail>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <h3 className={s.h3}>{d.twistHeading}</h3>
          <p className={s.lead}>{d.twist}</p>
        </div>
        <div className={cn(s.card, "space-y-2 p-5")}>
          <p className={s.label}>{d.questionLabel}</p>
          <p className={s.h3}>{d.question}</p>
        </div>
      </div>
    </MotionRevealBlock>
  )
}

export function VityUsersChapter({ theme }: { theme: CaseStudyTheme }) {
  const s = CHAPTER_STYLES[theme]
  const d = VITY_USERS
  return (
    <MotionRevealBlock id="users" className={s.section}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />

      <div className="grid gap-4 md:grid-cols-3">
        {d.personas.map((p) => (
          <div key={p.name} className={cn(s.card, "flex flex-col gap-4 p-5")}>
            <div className="space-y-1">
              <p className={s.small}>{p.priority}</p>
              <h3 className={s.h3}>{p.name}</h3>
              <p className={s.body}>{p.who}</p>
              <p className={s.body}>{p.tools}</p>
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

      <MoreDetail s={s} label={d.moreHeading} hint={d.moreHint}>
        <div className="space-y-3">
          <h3 className={s.h3}>{d.arrivalHeading}</h3>
          <dl className="grid gap-4 sm:grid-cols-3">
            {d.arrivals.map((a) => (
              <div key={a.from}>
                <dt className={s.h4}>{a.from}</dt>
                <dd className={s.body}>{a.to}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-4">
          <div className="max-w-[66ch] space-y-1.5">
            <h3 className={s.h3}>{d.journeyHeading}</h3>
            <p className={s.lead}>{d.journeyLead}</p>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-label="User journey map, scrolls sideways on small screens"
            className={cn(s.card, "overflow-x-auto")}
          >
            <table className="w-full min-w-[820px] table-fixed border-collapse text-left align-top">
              <thead>
                <tr className={cn("border-b", s.line)}>
                  <th className={cn(s.small, "w-[92px] px-4 py-3 font-normal")}>
                    Stage
                  </th>
                  {d.journey.map((j) => (
                    <th
                      key={j.stage}
                      scope="col"
                      className={cn(s.h4, "px-3 py-3")}
                    >
                      {j.stage}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["Does", "does"],
                    ["Mood", "level"],
                    ["Pain", "pain"],
                    ["Redesign", "fix"],
                  ] as const
                ).map(([name, key], rowIdx) => (
                  <tr
                    key={key}
                    className={cn(rowIdx > 0 && "border-t", s.line)}
                  >
                    <th
                      scope="row"
                      className={cn(s.small, "px-4 py-3 align-top font-normal")}
                    >
                      {name}
                    </th>
                    {d.journey.map((j) => (
                      <td key={j.stage} className="px-3 py-3 align-top">
                        {key === "level" ? (
                          <div className="space-y-1.5">
                            <div aria-hidden="true" className="flex gap-1">
                              {[1, 2, 3, 4].map((n) => (
                                <span
                                  key={n}
                                  className={cn(
                                    "h-1.5 w-4 rounded-full",
                                    n <= j.level ? s.dotOn : s.dotOff
                                  )}
                                />
                              ))}
                            </div>
                            <span className={s.body}>{j.feels}</span>
                          </div>
                        ) : (
                          <p className={key === "fix" ? s.strong : s.body}>
                            {j[key]}
                          </p>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.small}>{d.journeyNote}</p>
        </div>
      </MoreDetail>
    </MotionRevealBlock>
  )
}

export function VityGoalsChapter({ theme }: { theme: CaseStudyTheme }) {
  const s = CHAPTER_STYLES[theme]
  const d = VITY_GOALS
  return (
    <MotionRevealBlock id="goals" className={s.section}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {d.columns.map((c) => (
          <div key={c.title} className={cn("space-y-2 border-t pt-4", s.line)}>
            <p className={s.small}>{c.title}</p>
            <h3 className={s.h3}>{c.summary}</h3>
            <ul className={cn(s.body, "list-disc space-y-1.5 pl-4")}>
              {c.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-[66ch]">
        <h3 className={s.h4}>{d.constraintsLabel}</h3>
        <p className={s.lead}>{d.constraints}</p>
      </div>
    </MotionRevealBlock>
  )
}

function ScreenButton({
  shot,
  crop,
  s,
  onOpen,
}: {
  shot: VityScreenshot
  crop?: VityCrop
  s: ChapterStyles
  onOpen: (src: string) => void
}) {
  // Crops are measured on a 2420 x 1512 version of each screen.
  const cropStyle: React.CSSProperties | undefined = crop && {
    position: "absolute",
    maxWidth: "none",
    width: `${(2420 / crop.w) * 100}%`,
    left: `${(-crop.x / crop.w) * 100}%`,
    top: `${(-crop.y / (crop.w * 0.8)) * 100}%`,
  }
  return (
    <button
      type="button"
      aria-label={`Open the full screen: ${shot.title}`}
      onClick={() => {
        playInterfaceSound("tick")
        onOpen(shot.src)
      }}
      className={cn(
        "relative block w-full cursor-zoom-in overflow-hidden border bg-[#1B1B19] focus-visible:ring-2 focus-visible:outline-none",
        crop ? "aspect-[5/4]" : "aspect-[16/10]",
        s.shot
      )}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        unoptimized
        style={cropStyle}
        className="h-auto w-full"
      />
    </button>
  )
}

export function VitySolutionChapter({
  theme,
  prototypeUrl,
  onOpenLightbox,
}: {
  theme: CaseStudyTheme
  prototypeUrl: string
  onOpenLightbox: (src: string) => void
}) {
  const s = CHAPTER_STYLES[theme]
  const d = VITY_SOLUTION
  return (
    <MotionRevealBlock id="walkthrough" className={s.section}>
      <ChapterIntro s={s} label={d.label} heading={d.heading} lead={d.lead} />

      <div className="space-y-4">
        <h3 className={s.h3}>{d.chatsHeading}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {d.chats.map((chat) => (
            <div
              key={chat.title}
              className={cn(s.card, "flex flex-col gap-4 p-5")}
            >
              <h4 className={s.h4}>{chat.title}</h4>
              {chat.memories.length > 0 && (
                <ul
                  aria-label="Memories Vity adds"
                  className="flex flex-wrap gap-2"
                >
                  {chat.memories.map((memory) => (
                    <li
                      key={memory}
                      className={cn(
                        s.strong,
                        s.line,
                        "flex items-center gap-1.5 rounded-full border px-3 py-1"
                      )}
                    >
                      <Check aria-hidden="true" className="size-3" />
                      {memory}
                    </li>
                  ))}
                </ul>
              )}
              <p className={cn(s.h3, "leading-snug")}>“{chat.message}”</p>
              <p className={cn(s.body, "mt-auto")}>{chat.after}</p>
            </div>
          ))}
        </div>
        <p className={s.small}>{d.chatsNote}</p>
      </div>

      <div className="space-y-5">
        <h3 className={s.h3}>{d.stepsHeading}</h3>
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
          {d.steps.map((step) => (
            <li key={step.number} className="space-y-4">
              <ScreenButton
                shot={step.shot}
                crop={step.crop}
                s={s}
                onOpen={onOpenLightbox}
              />
              <div className="max-w-[36ch] space-y-1.5">
                <h4 className={s.h3}>
                  {step.number}. {step.title}
                </h4>
                <p className={s.strong}>{step.thought}</p>
                <p className={s.body}>{step.answer}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className={cn(s.card, "space-y-2 p-5")}>
          <h3 className={s.h3}>{d.ruleHeading}</h3>
          <p className={s.lead}>{d.rule}</p>
          <a
            href={prototypeUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              s.strong,
              "inline-flex items-center gap-1 underline decoration-current/30 underline-offset-4"
            )}
          >
            Try it yourself in the prototype
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <div className={cn(s.card, "space-y-2 p-5")}>
          <h3 className={s.h3}>{d.builderHeading}</h3>
          <p className={s.lead}>{d.builder}</p>
        </div>
      </div>

      <MoreDetail s={s} label={d.moreHeading} hint={d.moreHint}>
        <div className="space-y-5">
          <ul className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-3 md:gap-x-6">
            {d.more.map((shot) => (
              <li key={shot.src} className="space-y-2.5">
                <ScreenButton shot={shot} s={s} onOpen={onOpenLightbox} />
                <div>
                  <h4 className={s.h4}>{shot.title}</h4>
                  <p className={s.body}>{shot.caption}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </MoreDetail>
    </MotionRevealBlock>
  )
}
