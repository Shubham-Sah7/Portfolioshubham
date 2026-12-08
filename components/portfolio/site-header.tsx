"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { SoundToggle, ThemeToggle } from "@/components/portfolio/editorial-primitives"
import { ResumeModal } from "@/components/portfolio/resume-modal"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { PROFILE } from "@/lib/portfolio-data"

const NAV_ITEMS = [
  { num: "01", label: "Intro", href: "#intro" },
  { num: "02", label: "Projects", href: "#projects" },
  { num: "03", label: "Sandbox", href: "#sandbox" },
  { num: "04", label: "About", href: "#about" },
  { num: "05", label: "Career", href: "#career" },
  { num: "06", label: "Testimonials", href: "#testimonials" },
]

function formatISTTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: PROFILE.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .toLowerCase()
    .replace(/\s+/g, "")
}

export function SiteHeader() {
  const [timeStr, setTimeStr] = React.useState<string>("")
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [resumeOpen, setResumeOpen] = React.useState(false)

  React.useEffect(() => {
    const update = () => setTimeStr(formatISTTime(new Date()))
    update()
    const id = setInterval(update, 15000)
    return () => clearInterval(id)
  }, [])

  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileMenuOpen])

  return (
    <>
      <header className="rise mx-auto w-full max-w-[632px] px-6 pt-12 sm:pt-20">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div className="min-w-0">
            <Link
              href="/"
              className="font-heading text-[15px] font-medium tracking-[-0.01em] text-foreground transition-opacity hover:opacity-75"
            >
              {PROFILE.name}
            </Link>
            <p className="mt-0.5 whitespace-nowrap font-mono text-[11.5px] tabular-nums text-muted-foreground">
              <span className={timeStr ? "opacity-100" : "opacity-0"}>
                {timeStr || "8:30pm"}
              </span>{" "}
              in {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-3 text-[13px] text-muted-foreground sm:flex"
            >
              <a
                href="#projects"
                className="transition-colors duration-150 hover:text-foreground"
              >
                Projects
              </a>
              <a
                href="#sandbox"
                className="transition-colors duration-150 hover:text-foreground"
              >
                Sandbox
              </a>
              <a
                href="#about"
                className="transition-colors duration-150 hover:text-foreground"
              >
                About
              </a>
              <a
                href="#career"
                className="transition-colors duration-150 hover:text-foreground"
              >
                Career
              </a>
              <button
                type="button"
                data-sound-custom
                onClick={() => {
                  playInterfaceSound("chime")
                  setResumeOpen(true)
                }}
                className="cursor-pointer transition-colors duration-150 hover:text-foreground"
              >
                Resume
              </button>
            </nav>

            <div className="flex items-center gap-0.5">
              <SoundToggle />
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="grid size-8 place-items-center rounded-full text-foreground/80 transition-colors hover:bg-foreground/[0.06] hover:text-foreground sm:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="mt-3 border border-border bg-card p-3 sm:hidden"
          >
            <ul className="divide-y divide-border">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px]">{item.num}</span>
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setResumeOpen(true)
                  }}
                  className="flex w-full items-center justify-between py-2.5 text-left text-[14px] text-foreground"
                >
                  <span>Resume</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    CV
                  </span>
                </button>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  )
}
