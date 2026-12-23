"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react"

import {
  CopyNotice,
  SnapSpan,
  useCopyEmail,
} from "@/components/portfolio/editorial-primitives"
import { SkySceneDither } from "@/components/portfolio/sky-scene-dither"
import { FALLBACK_GITHUB_CONTRIBUTIONS } from "@/lib/github-contributions"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { PROFILE } from "@/lib/portfolio-data"

const HERO_ROLES = [
  "Product Designer",
  "AI Product Builder",
  "Design Systems",
  "Design Engineer",
] as const

const ROLE_SLOT_SECONDS = 3.4

function getIstTelemetry(date: Date): {
  clock: string
  status: string
  active: boolean
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date)

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "12")
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00"
  const second = parts.find((p) => p.type === "second")?.value ?? "00"
  const clock = `${String(hour).padStart(2, "0")}:${minute}:${second} IST`

  if (hour >= 9 && hour < 22) {
    return { clock, status: "Building in BLR", active: true }
  }
  if (hour >= 22 || hour < 2) {
    return { clock, status: "Late Build", active: true }
  }
  return { clock, status: "Recharging", active: false }
}

function SlotPhrase({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  return (
    <span aria-label={text} className={className}>
      <span aria-hidden="true" className="inline-flex flex-wrap items-baseline">
        {Array.from(text).map((char, idx) => (
          <span
            key={idx}
            className="studio-char-slot"
            style={{ "--char-i": idx } as React.CSSProperties}
          >
            <span className="studio-char-sizer">
              {char === " " ? "\u00A0" : char}
            </span>
            <span className="studio-char-face studio-char-face-rest">
              {char === " " ? "\u00A0" : char}
            </span>
            <span className="studio-char-face studio-char-face-hover">
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}

export function IntroSection() {
  const { copied, copy } = useCopyEmail(PROFILE.email)
  const [roleIndex, setRoleIndex] = React.useState(0)
  const [telemetry, setTelemetry] = React.useState(() =>
    getIstTelemetry(new Date())
  )
  const [contribTotal, setContribTotal] = React.useState<number>(
    FALLBACK_GITHUB_CONTRIBUTIONS.totalContributions
  )

  React.useEffect(() => {
    const update = () => setTelemetry(getIstTelemetry(new Date()))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  React.useEffect(() => {
    const controller = new AbortController()
    fetch(
      `/api/github/contributions?username=${encodeURIComponent(PROFILE.socials.github.handle)}`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { totalContributions?: number } | null) => {
        if (data?.totalContributions && data.totalContributions > 0) {
          setContribTotal(data.totalContributions)
        }
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  const cycleRole = () => {
    playInterfaceSound("tick")
    setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length)
  }

  return (
    <section
      id="intro"
      className="mx-auto w-full max-w-[632px] scroll-mt-12 px-6 pt-8 sm:pt-10"
    >
      {/* Top Identity & Live Telemetry Row inspired by aaravkashyapsingh.com */}
      <div
        className="rise flex flex-wrap items-start justify-between gap-4"
        style={{ "--i": 0 } as React.CSSProperties}
      >
        <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
          <button
            type="button"
            data-sound-custom
            onClick={cycleRole}
            title="Click to cycle focus"
            aria-label={`${PROFILE.name} portrait (${HERO_ROLES[roleIndex]}). Click to cycle focus`}
            className="group/portrait relative size-[72px] shrink-0 cursor-pointer overflow-hidden rounded-[12px] border border-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25 sm:size-[80px]"
          >
            <Image
              src={PROFILE.portrait.src}
              alt={PROFILE.portrait.alt}
              width={PROFILE.portrait.width}
              height={PROFILE.portrait.height}
              priority
              className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover/portrait:scale-[1.05]"
            />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-heading text-[16.5px] font-medium tracking-[-0.015em] text-foreground">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[11.5px] text-muted-foreground">
                @{PROFILE.socials.github.handle}
              </span>
            </div>

            {/* Staggered blur-wave role ticker */}
            <p className="mt-0.5 text-[13.5px] leading-[1.35] text-foreground/85">
              <span className="sr-only">{HERO_ROLES.join(", ")}</span>
              <span
                aria-hidden="true"
                className="inline-grid overflow-hidden align-top"
              >
                {HERO_ROLES.map((role, rIdx) => {
                  const slotIdx =
                    (rIdx - roleIndex + HERO_ROLES.length) % HERO_ROLES.length
                  return (
                    <span
                      key={`${role}-${roleIndex}`}
                      className="col-start-1 row-start-1 whitespace-nowrap"
                    >
                      {Array.from(role).map((char, cIdx) => {
                        const delay =
                          slotIdx * ROLE_SLOT_SECONDS + cIdx * 0.014
                        return (
                          <span
                            key={cIdx}
                            className="studio-role-letter"
                            style={
                              {
                                "--role-delay": `${delay}s`,
                              } as React.CSSProperties
                            }
                          >
                            {char}
                          </span>
                        )
                      })}
                    </span>
                  )
                })}
              </span>
            </p>

            {/* Live IST activity telemetry */}
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.07em] text-muted-foreground">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${
                  telemetry.active ? "bg-emerald-500" : "bg-muted-foreground/60"
                }`}
              />
              <span>{telemetry.status}</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <span
                data-live-ist-clock
                suppressHydrationWarning
                className="tabular-nums"
              >
                {telemetry.clock}
              </span>
            </p>
          </div>
        </div>

        {/* Right live signal readout */}
        <div className="flex shrink-0 flex-col items-start gap-1 pt-0.5 sm:items-end sm:text-right">
          <a
            href="#github-activity"
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <strong className="font-medium tabular-nums text-foreground">
              {contribTotal.toLocaleString()}
            </strong>
            <span>contributions this yr</span>
          </a>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-emerald-500"
            />
            <span>Open to new work</span>
          </span>
        </div>
      </div>

      {/* Signature Statement Headline ("can you build this?") in Instrument Serif */}
      <h1
        style={
          {
            fontFamily: "var(--studio-serif), Georgia, serif",
            "--i": 1,
          } as React.CSSProperties
        }
        className="rise mt-6 max-w-[24ch] text-[34px] font-normal leading-[1.12] tracking-[-0.015em] text-foreground sm:mt-7 sm:text-[42px]"
        aria-label="I turn can you build this? into products that actually ship and scale."
      >
        <span>I turn </span>
        <em
          onMouseEnter={() => playInterfaceSound("whisper")}
          className="studio-slot-trigger mr-[0.22em] cursor-default italic text-foreground"
        >
          <SlotPhrase text="“can you build this?”" />
        </em>
        <span> into products that actually ship &amp; scale.</span>
      </h1>

      {/* Supporting narrative with kshv.me interactive dimension callouts */}
      <p
        className="rise mt-4 text-[15px] leading-[1.68] text-muted-foreground"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <SnapSpan accent="orange">6+ years</SnapSpan> across SaaS, AI,
        Fintech, Enterprise, and Health-Tech, taking products from{" "}
        <SnapSpan accent="pink">0 → 1</SnapSpan>, crafting scalable design
        systems, and pursuing an MBA in AI &amp; Product Management at{" "}
        <SnapSpan accent="blue">IIT Patna</SnapSpan> while leading a{" "}
        <SnapSpan accent="green">2,000+ member</SnapSpan> design community.
      </p>

      {/* Primary CTAs & Social Strip */}
      <div
        className="rise mt-5 flex flex-wrap items-center gap-x-3 gap-y-3"
        style={{ "--i": 3 } as React.CSSProperties}
      >
        <button
          type="button"
          onClick={copy}
          data-snow-ledge="top"
          className="inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-3.5 text-[13px] font-medium text-background transition-transform duration-150 hover:opacity-90 active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-500" />
              <span>Copied email</span>
            </>
          ) : (
            <>
              <Copy className="size-3 opacity-80" />
              <span>{PROFILE.email}</span>
            </>
          )}
        </button>

        <a
          href="#projects"
          data-snow-ledge="top"
          className="group/work inline-flex h-8.5 items-center gap-1.5 rounded-full border border-border px-3.5 text-[13px] text-foreground transition-colors hover:border-foreground/35 hover:bg-surface"
        >
          <span>See the work</span>
          <ArrowRight className="size-3.5 transition-transform duration-150 group-hover/work:translate-x-0.5" />
        </a>

        <div className="flex items-center gap-3 pl-1 font-mono text-[11.5px] text-muted-foreground">
          <a
            href={PROFILE.socials.linkedin.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3 opacity-60" />
          </a>
          <a
            href={PROFILE.socials.behance.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
          >
            <span>Behance</span>
            <ArrowUpRight className="size-3 opacity-60" />
          </a>
          <a
            href={PROFILE.socials.github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
          >
            <span>GitHub</span>
            <ArrowUpRight className="size-3 opacity-60" />
          </a>
        </div>
      </div>

      {/* Interactive Day / Night pixel pitch canvas */}
      <SkySceneDither />

      <CopyNotice visible={copied} email={PROFILE.email} />
    </section>
  )
}
