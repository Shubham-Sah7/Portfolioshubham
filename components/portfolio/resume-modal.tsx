"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { ArrowUpRight, X } from "lucide-react"

import {
  CAREER,
  EDUCATION_AND_COMMUNITY,
  PROFILE,
  SKILLS_GROUPS,
} from "@/lib/portfolio-data"

const emptySubscribe = () => () => {}

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  React.useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!mounted || !open) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume: Shubham Sah"
      className="fixed inset-0 z-[10050] flex items-start justify-center overflow-y-auto bg-background/92 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="my-4 w-full max-w-[680px] border border-border bg-card p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              Curriculum Vitae
            </p>
            <h2 className="mt-1 font-heading text-[20px] font-medium tracking-[-0.02em] text-foreground">
              {PROFILE.name}
            </h2>
            <p className="mt-1 font-mono text-[11.5px] text-muted-foreground">
              {PROFILE.resumeHeadline}
            </p>
            <p className="mt-2 font-mono text-[11.5px] text-muted-foreground">
              {PROFILE.location} ·{" "}
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
              >
                {PROFILE.email}
              </a>{" "}
              ·{" "}
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
              >
                {PROFILE.phone}
              </a>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1.5 border border-border px-3 font-mono text-[11.5px] text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
            >
              <span>Original PDF</span>
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="grid size-8 cursor-pointer place-items-center border border-border text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-8 text-[14px] leading-[1.65]">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              Summary
            </h3>
            <p className="mt-2 text-foreground/90">{PROFILE.resumeSummary}</p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              Experience
            </h3>
            <div className="mt-3 space-y-6">
              {CAREER.map((item) => (
                <div
                  key={`${item.company}-${item.duration}`}
                  className="border-t border-border pt-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-heading text-[15px] font-medium text-foreground">
                      {item.role}, {item.company}
                    </p>
                    <p className="font-mono text-[11.5px] tabular-nums text-muted-foreground">
                      {item.location ? `${item.location} · ` : ""}
                      {item.duration}
                    </p>
                  </div>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    {item.summary}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-foreground/85">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[2px] font-mono text-[11px] text-muted-foreground"
                        >
                          ·
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              Skills
            </h3>
            <dl className="mt-3 divide-y divide-border border-t border-border">
              {SKILLS_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1.5 py-2.5 sm:grid-cols-[140px_1fr]"
                >
                  <dt className="font-mono text-[11.5px] text-muted-foreground">
                    {group.label}
                  </dt>
                  <dd className="text-[13.5px] text-foreground/90">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              Education & Community
            </h3>
            <div className="mt-3 divide-y divide-border border-t border-border">
              {EDUCATION_AND_COMMUNITY.map((edu) => (
                <div
                  key={edu.title}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-2.5"
                >
                  <div>
                    <p className="font-medium text-foreground">{edu.title}</p>
                    <p className="text-[13px] text-muted-foreground">
                      {edu.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[11.5px] tabular-nums text-muted-foreground">
                    {edu.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
