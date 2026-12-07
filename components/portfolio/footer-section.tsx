"use client"

import { ArrowUpRight, Check, Copy, Volume2, VolumeX } from "lucide-react"

import {
  CopyNotice,
  useCopyEmail,
  useInterfaceSoundSetting,
} from "@/components/portfolio/editorial-primitives"
import { PostageStamp } from "@/components/portfolio/postage-stamp"
import { PROFILE } from "@/lib/portfolio-data"

export function FooterSection() {
  const { copied, copy } = useCopyEmail(PROFILE.email)
  const { enabled: soundEnabled, toggle: toggleSound } = useInterfaceSoundSetting()

  const socialRows = [
    {
      label: PROFILE.socials.linkedin.label,
      value: PROFILE.socials.linkedin.handle,
      href: PROFILE.socials.linkedin.href,
    },
    {
      label: PROFILE.socials.behance.label,
      value: PROFILE.socials.behance.handle,
      href: PROFILE.socials.behance.href,
    },
    {
      label: PROFILE.socials.twitter.label,
      value: PROFILE.socials.twitter.handle,
      href: PROFILE.socials.twitter.href,
    },
    {
      label: PROFILE.socials.github.label,
      value: PROFILE.socials.github.handle,
      href: PROFILE.socials.github.href,
    },
  ]

  return (
    <footer className="mx-auto w-full max-w-[632px] px-6 pb-24 pt-12 sm:pb-28 sm:pt-14">
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-8 gap-y-6">
          <div className="min-w-0 max-w-[340px]">
            <button
              type="button"
              onClick={copy}
              className="group/row flex h-10 w-full cursor-pointer items-center justify-between gap-4 border-b border-border/55 text-left text-[14.5px] transition-colors"
            >
              <span className="text-muted-foreground">Email</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground transition-colors duration-150 group-hover/row:text-[var(--select)]">
                <span>{copied ? "Copied email" : PROFILE.email}</span>
                {copied ? (
                  <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="size-3 opacity-50 transition-opacity group-hover/row:opacity-100" />
                )}
              </span>
            </button>

            {socialRows.map((row) => (
              <a
                key={row.label}
                href={row.href}
                target="_blank"
                rel="noreferrer"
                className="group/row flex h-10 w-full items-center justify-between gap-4 border-b border-border/55 last:border-b-0 text-[14.5px] transition-colors"
              >
                <span className="text-muted-foreground">{row.label}</span>
                <span className="inline-flex items-center gap-1 text-foreground transition-colors duration-150 group-hover/row:text-[var(--select)]">
                  <span>{row.value}</span>
                  <ArrowUpRight className="size-3.5 opacity-55 transition-all duration-150 group-hover/row:-translate-y-[1px] group-hover/row:translate-x-[1px] group-hover/row:opacity-100" />
                </span>
              </a>
            ))}
          </div>

          <div className="flex justify-end pt-1">
            <PostageStamp
              variant="mark"
              size="footer"
              className="mark-stamp"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.footerSubtitle}
          </span>
          <button
            type="button"
            data-sound-custom
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-foreground"
          >
            {soundEnabled ? (
              <Volume2 className="size-3" />
            ) : (
              <VolumeX className="size-3 opacity-60" />
            )}
            <span>{soundEnabled ? "Sound on" : "Sound off"}</span>
          </button>
        </div>
      </div>

      <CopyNotice visible={copied} email={PROFILE.email} />
    </footer>
  )
}
