"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Volume2, VolumeX, X } from "lucide-react"
import { useTheme } from "next-themes"

import {
  PostageStamp,
  type StampVariant,
} from "@/components/portfolio/postage-stamp"
import {
  isInterfaceSoundsEnabled,
  playInterfaceSound,
  serverInterfaceSoundsSnapshot,
  setInterfaceSoundsEnabled,
  subscribeInterfaceSounds,
} from "@/lib/interface-sounds"
import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*  SectionReveal — Subtle entrance animation when entering viewport           */
/* -------------------------------------------------------------------------- */
export function SectionReveal({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  const ref = React.useRef<HTMLElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(raf)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "group/section scroll-mt-12 transition-[opacity,transform] duration-500 ease-out",
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        className
      )}
    >
      {children}
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  SectionHeading — Postage stamp emblem + editorial monospace numbering      */
/* -------------------------------------------------------------------------- */
export function SectionHeading({
  number,
  label,
  title,
  stamp,
  rightSlot,
}: {
  number: string
  label: string
  title: string
  stamp?: StampVariant
  rightSlot?: React.ReactNode
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-3.5">
      <div className="flex items-center gap-3.5">
        {stamp ? (
          <PostageStamp
            variant={stamp}
            className="-rotate-6 transition-transform duration-300 ease-out group-hover/section:rotate-12"
          />
        ) : null}
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
            <span>{number}</span>
            <span>{label}</span>
          </div>
          <h2 className="font-heading text-[18px] font-medium tracking-[-0.02em] text-foreground">
            {title}
          </h2>
        </div>
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  SnapSpan — kshv.me-inspired designer selection box on intro hover          */
/* -------------------------------------------------------------------------- */
type SnapAccent = "green" | "orange" | "blue" | "pink"

const SNAP_COLOR_MAP: Record<SnapAccent, string> = {
  green: "var(--snap-green)",
  orange: "var(--snap-orange)",
  blue: "var(--snap-blue)",
  pink: "var(--snap-pink)",
}

export function SnapSpan({
  children,
  accent = "blue",
  href,
}: {
  children: React.ReactNode
  accent?: SnapAccent
  href?: string
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [hovered, setHovered] = React.useState(false)
  const [dims, setDims] = React.useState<{ w: number; h: number } | null>(null)

  const handleEnter = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      setDims({ w: Math.round(rect.width), h: Math.round(rect.height) })
    }
    setHovered(true)
  }

  const handleLeave = () => {
    setHovered(false)
  }

  const colorVar = SNAP_COLOR_MAP[accent]

  const content = href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-border underline-offset-[4px] transition-[text-decoration-color] duration-150 hover:decoration-foreground"
    >
      {children}
    </a>
  ) : (
    children
  )

  return (
    <span
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      data-on={hovered}
      className="relative inline-block whitespace-nowrap transition-colors duration-150 ease-out data-[on=true]:text-foreground"
    >
      {content}
      {hovered ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[3px] -inset-y-[1px] z-10 border"
          style={{ borderColor: colorVar }}
        >
          <span
            className="absolute -left-[2.5px] -top-[2.5px] size-[5px] border bg-background"
            style={{ borderColor: colorVar }}
          />
          <span
            className="absolute -right-[2.5px] -top-[2.5px] size-[5px] border bg-background"
            style={{ borderColor: colorVar }}
          />
          <span
            className="absolute -bottom-[2.5px] -left-[2.5px] size-[5px] border bg-background"
            style={{ borderColor: colorVar }}
          />
          <span
            className="absolute -bottom-[2.5px] -right-[2.5px] size-[5px] border bg-background"
            style={{ borderColor: colorVar }}
          />
          {dims ? (
            <span
              className="absolute bottom-full left-1/2 mb-[4px] -translate-x-1/2 rounded-[2px] px-1 py-[1px] font-mono text-[9.5px] leading-none text-white tabular-nums shadow-none"
              style={{ backgroundColor: colorVar }}
            >
              {dims.w} × {dims.h}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/*  ThemeToggle — half-circle contrast button                                  */
/* -------------------------------------------------------------------------- */
const emptySubscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <button
      type="button"
      data-sound-custom
      onClick={() => {
        playInterfaceSound("toggle")
        setTheme(isDark ? "light" : "dark")
      }}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme (D)" : "Switch to dark theme (D)"}
      className="relative grid size-8 cursor-pointer place-items-center rounded-full text-foreground/75 outline-none transition-[background-color,color,transform] duration-150 ease-out hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground/20 active:scale-[0.95]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="17"
        height="17"
        viewBox="0 0 18 18"
        aria-hidden="true"
      >
        <path
          d="M5 9C5 6.7909 6.79084 5 9 5V13C6.79084 13 5 11.2091 5 9Z"
          fill="currentColor"
        />
        <path
          d="M1 9C1 4.58179 4.58168 1 9 1V5C6.79084 5 5 6.7909 5 9C5 11.2091 6.79084 13 9 13V17C4.58168 17 1 13.4182 1 9Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M13 9C13 6.7909 11.2092 5 9 5V13C11.2092 13 13 11.2091 13 9Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M17 9C17 4.58179 13.4183 1 9 1V5C11.2092 5 13 6.7909 13 9C13 11.2091 11.2092 13 9 13V17C13.4183 17 17 13.4182 17 9Z"
          fill="currentColor"
        />
      </svg>
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*  SoundToggle — tactile UI sound mute/unmute button                         */
/* -------------------------------------------------------------------------- */
export function useInterfaceSoundSetting() {
  const enabled = React.useSyncExternalStore(
    subscribeInterfaceSounds,
    isInterfaceSoundsEnabled,
    serverInterfaceSoundsSnapshot
  )

  const toggle = React.useCallback(() => {
    const next = !enabled
    if (!next) {
      playInterfaceSound("release")
    }
    setInterfaceSoundsEnabled(next)
    if (next) {
      playInterfaceSound("toggle")
    }
  }, [enabled])

  return { enabled, toggle }
}

export function SoundToggle() {
  const { enabled, toggle } = useInterfaceSoundSetting()

  return (
    <button
      type="button"
      data-sound-custom
      data-sound-toggle-btn
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute UI interaction sounds" : "Enable UI interaction sounds"}
      title={enabled ? "UI Sounds: On (click to mute)" : "UI Sounds: Off (click to enable)"}
      className={cn(
        "relative grid size-8 cursor-pointer place-items-center rounded-full text-foreground/75 outline-none transition-[background-color,color,opacity,transform] duration-150 ease-out hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground/20 active:scale-[0.95]",
        !enabled && "opacity-55"
      )}
    >
      {enabled ? (
        <Volume2 className="size-4" />
      ) : (
        <VolumeX className="size-4" />
      )}
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*  useCopyEmail — Clipboard helper with status feedback                       */
/* -------------------------------------------------------------------------- */
export function useCopyEmail(email: string) {
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const copy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = email
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
    }

    playInterfaceSound("success")
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 2600)
  }, [email])

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return { copied, copy }
}

/* -------------------------------------------------------------------------- */
/*  EditorialLink — Clean link with smooth underline and arrow motion          */
/* -------------------------------------------------------------------------- */
export function EditorialLink({
  href,
  children,
  external = true,
  className,
}: {
  href: string
  children: React.ReactNode
  external?: boolean
  className?: string
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "group/elink inline-flex items-center gap-1 font-medium text-foreground underline decoration-foreground/25 decoration-1 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 ease-out hover:decoration-foreground",
        className
      )}
    >
      <span>{children}</span>
      {external ? (
        <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-150 ease-out group-hover/elink:-translate-y-[1px] group-hover/elink:translate-x-[1px] group-hover/elink:text-foreground" />
      ) : (
        <ArrowRight className="size-3.5 text-muted-foreground transition-transform duration-150 ease-out group-hover/elink:translate-x-[2px] group-hover/elink:text-foreground" />
      )}
    </a>
  )
}

/* -------------------------------------------------------------------------- */
/*  LightboxModal — Distraction-free photo & asset preview                     */
/* -------------------------------------------------------------------------- */
export interface LightboxImage {
  src: string
  width: number
  height: number
  alt: string
  title?: string
  caption?: string
  backdrop?: "surface" | "paper" | "ink"
  invertInDark?: boolean
  blendSketch?: boolean
}

export function LightboxModal({
  items,
  index,
  onClose,
  onChangeIndex,
}: {
  items: LightboxImage[]
  index: number | null
  onClose: () => void
  onChangeIndex?: (nextIndex: number) => void
}) {
  const isOpen = index !== null && items[index] !== undefined
  const current = index !== null ? items[index] : undefined
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  React.useEffect(() => {
    if (!isOpen || index === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose()
      } else if (
        e.key === "ArrowRight" &&
        onChangeIndex &&
        items.length > 1
      ) {
        onChangeIndex((index! + 1) % items.length)
      } else if (
        e.key === "ArrowLeft" &&
        onChangeIndex &&
        items.length > 1
      ) {
        onChangeIndex((index! - 1 + items.length) % items.length)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen, index, items.length, onClose, onChangeIndex])

  if (!mounted || !isOpen || !current || index === null) return null

  const frameBg =
    current.backdrop === "paper"
      ? "bg-[#fafafa] p-6 sm:p-10"
      : current.backdrop === "ink"
        ? "bg-[#121024] p-8 sm:p-12"
        : "bg-surface"

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title || current.alt}
      className="fixed inset-0 z-[10050] flex items-center justify-center bg-background/92 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[780px] flex-col gap-3 border border-border bg-card p-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border pb-2.5">
          <div className="min-w-0">
            {current.title ? (
              <p className="truncate font-heading text-[15px] font-medium text-foreground">
                {current.title}
              </p>
            ) : null}
            {current.caption ? (
              <p className="truncate text-[13px] text-muted-foreground">
                {current.caption}
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-1.5">
            {items.length > 1 && onChangeIndex ? (
              <span className="mr-1 font-mono text-[11px] tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")} of{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            ) : null}
            {items.length > 1 && onChangeIndex ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((index - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="grid size-7 cursor-pointer place-items-center border border-border text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
                >
                  <ArrowLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((index + 1) % items.length)}
                  aria-label="Next image"
                  className="grid size-7 cursor-pointer place-items-center border border-border text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="grid size-7 cursor-pointer place-items-center border border-border text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>

        <div
          className={cn(
            "relative flex max-h-[72vh] w-full items-center justify-center overflow-hidden",
            frameBg
          )}
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            className={cn(
              "max-h-[70vh] w-auto object-contain",
              current.invertInDark && !current.blendSketch && "dark:invert",
              current.blendSketch &&
                "brightness-[1.09] contrast-[1.18] mix-blend-multiply dark:brightness-[1.1] dark:contrast-[1.22] dark:invert dark:mix-blend-screen"
            )}
          />
        </div>
      </div>
    </div>,
    document.body
  )
}

/* -------------------------------------------------------------------------- */
/*  CopyToast — Minimal feedback pill when email is copied                     */
/* -------------------------------------------------------------------------- */
export function CopyNotice({
  visible,
  email,
}: {
  visible: boolean
  email: string
}) {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  if (!mounted || !visible) return null

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="studio-toast-in pointer-events-none fixed bottom-[74px] right-4 z-[10040] flex items-center gap-2.5 rounded-[8px] border border-border bg-card px-3.5 py-2.5 text-[13px] text-foreground shadow-sm sm:bottom-[78px] sm:right-6"
    >
      <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
      <span className="font-mono text-[12px]">Copied {email}</span>
    </div>,
    document.body
  )
}
