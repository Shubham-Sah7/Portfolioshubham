"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Moon, Play, Eye, EyeOff, Zap, X, CircleDot } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { festiveNewYear, isFestiveSeason } from "@/lib/festive-season"
import { SANTA_CAP_BRIM, SantaCap } from "@/components/portfolio/santa-cap"
import {
  isInterfaceSoundsEnabled,
  playInterfaceSound,
  subscribeInterfaceSounds,
} from "@/lib/interface-sounds"

export type RonaldoVariantId =
  | "classic-white"
  | "man-red"
  | "portugal"
  | "alnassr"
  | "retro-dot"
  | "obsidian"

interface RonaldoVariant {
  id: RonaldoVariantId
  label: string
  src: string
  filter: string
  darkInvert?: boolean
}

const RONALDO_VARIANTS: RonaldoVariant[] = [
  {
    id: "classic-white",
    label: "CR7 White",
    src: "/images/studio/ronaldo-siuuu.png",
    filter: "none",
  },
  {
    id: "man-red",
    label: "Red #7",
    src: "/images/studio/ronaldo-siuuu.png",
    filter: "brightness(0.78) sepia(1) hue-rotate(-52deg) saturate(4.2) contrast(1.08)",
  },
  {
    id: "portugal",
    label: "Sporting",
    src: "/images/studio/ronaldo-siuuu.png",
    filter: "brightness(0.78) sepia(1) hue-rotate(82deg) saturate(2.6) contrast(1.1)",
  },
  {
    id: "alnassr",
    label: "Gold #7",
    src: "/images/studio/ronaldo-siuuu.png",
    filter: "sepia(0.85) hue-rotate(6deg) saturate(3.1) brightness(1.02)",
  },
  {
    id: "retro-dot",
    label: "Halftone",
    src: "/images/studio/ronaldo-retro.png",
    filter: "contrast(1.15)",
    darkInvert: true,
  },
  {
    id: "obsidian",
    label: "Obsidian",
    src: "/images/studio/ronaldo-siuuu.png",
    filter: "invert(1) hue-rotate(180deg) contrast(1.1)",
  },
]

const STORAGE_PREFIX = "cr7-companion:"
const DODGE_PADDING = 18

function getStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return typeof parsed === typeof fallback ? parsed : fallback
  } catch {
    return fallback
  }
}

function setStorage<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
  } catch {
    // Ignore private mode errors
  }
}

interface RectBox {
  left: number
  top: number
  right: number
  bottom: number
}

function getDodgeRects(): RectBox[] {
  const els = document.querySelectorAll("[data-oneko-dodge], #oneko-dodge")
  const rects: RectBox[] = []
  for (let i = 0; i < els.length; i++) {
    const r = els[i].getBoundingClientRect()
    if (r.width === 0 || r.height === 0) continue
    rects.push({
      left: r.left - DODGE_PADDING,
      top: r.top - DODGE_PADDING,
      right: r.right + DODGE_PADDING,
      bottom: r.bottom + DODGE_PADDING,
    })
  }
  return rects
}

function pointInRect(px: number, py: number, r: RectBox): boolean {
  return px >= r.left && px <= r.right && py >= r.top && py <= r.bottom
}

function nearestPointOnBoundary(px: number, py: number, r: RectBox) {
  const cx = Math.max(r.left, Math.min(r.right, px))
  const cy = Math.max(r.top, Math.min(r.bottom, py))
  const dL = px - r.left
  const dR = r.right - px
  const dT = py - r.top
  const dB = r.bottom - py
  const m = Math.min(dL, dR, dT, dB)
  if (m === dL) return { x: r.left, y: cy }
  if (m === dR) return { x: r.right, y: cy }
  if (m === dT) return { x: cx, y: r.top }
  return { x: cx, y: r.bottom }
}

const emptySubscribe = () => () => {}

export function RonaldoCompanion() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const [visible, setVisible] = React.useState(true)
  const [resting, setResting] = React.useState(false)
  const [withBall, setWithBall] = React.useState(true)
  const [variantId, setVariantId] = React.useState<RonaldoVariantId>("classic-white")
  const [pickerOpen, setPickerOpen] = React.useState(false)
  const [celebrating, setCelebrating] = React.useState(false)
  const [isDragging, setIsDragging] = React.useState(false)
  // Festive season: Santa cap and a holiday greeting bubble
  const [festive] = React.useState(isFestiveSeason)
  const [greetSide, setGreetSide] = React.useState<"left" | "right" | null>(null)

  const actorRef = React.useRef<HTMLDivElement>(null)
  const spriteWrapRef = React.useRef<HTMLDivElement>(null)
  const ballRef = React.useRef<HTMLDivElement>(null)

  const posRef = React.useRef({ x: 56, y: 120 })
  const mouseRef = React.useRef({ x: 56, y: 120 })
  const facingLeftRef = React.useRef(false)
  const draggingRef = React.useRef(false)
  const restingRef = React.useRef(false)
  const withBallRef = React.useRef(true)
  const visibleRef = React.useRef(true)
  const celebratingRef = React.useRef(false)
  const celebrationTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const ballRotRef = React.useRef(0)
  const siuuuAudioRef = React.useRef<HTMLAudioElement | null>(null)
  const lastTouchSiuuuRef = React.useRef(0)

  // Hydrate persisted controls once mounted
  React.useEffect(() => {
    const savedVisible = getStorage<boolean>("visible", true)
    const savedRest = getStorage<boolean>("resting", false)
    const savedBall = getStorage<boolean>("withBall", true)
    const savedVariant = getStorage<string>("variant", "classic-white") as RonaldoVariantId

    setVisible(savedVisible)
    setResting(savedRest)
    setWithBall(savedBall)
    if (RONALDO_VARIANTS.some((v) => v.id === savedVariant)) {
      setVariantId(savedVariant)
    }

    restingRef.current = savedRest
    withBallRef.current = savedBall
    visibleRef.current = savedVisible

    // Start cleanly inside quiet margin (left gutter on desktop, right whitespace on mobile)
    const isNarrow = window.innerWidth < 768
    const startX = isNarrow
      ? window.innerWidth - 46
      : Math.max(48, Math.min(96, Math.floor((window.innerWidth - 632) / 4)))
    const startY = isNarrow ? 216 : 94
    posRef.current = { x: startX, y: startY }
    mouseRef.current = { x: startX, y: startY }

    // Preload Halftone kit sprite and Ronaldo SIUUU clip
    const preloadRetro = new window.Image()
    preloadRetro.src = "/images/studio/ronaldo-retro.png"

    const audio = new window.Audio("/sounds/cr7-siuuu.mp3")
    audio.preload = "auto"
    audio.volume = 0.72
    siuuuAudioRef.current = audio

    const unsubMute = subscribeInterfaceSounds(() => {
      if (!isInterfaceSoundsEnabled() && siuuuAudioRef.current) {
        siuuuAudioRef.current.pause()
        siuuuAudioRef.current.currentTime = 0
      }
    })

    return () => {
      unsubMute()
      audio.pause()
      siuuuAudioRef.current = null
    }
  }, [])

  React.useEffect(() => {
    restingRef.current = resting
    setStorage("resting", resting)
    window.dispatchEvent(
      new CustomEvent("ronaldo:state-change", {
        detail: { visible, resting, withBall, variantId },
      })
    )
  }, [resting, visible, withBall, variantId])

  React.useEffect(() => {
    withBallRef.current = withBall
    setStorage("withBall", withBall)
  }, [withBall])

  React.useEffect(() => {
    visibleRef.current = visible
    setStorage("visible", visible)
  }, [visible])

  React.useEffect(() => {
    setStorage("variant", variantId)
  }, [variantId])

  const playSiuuuVoice = React.useCallback(() => {
    if (!isInterfaceSoundsEnabled()) return
    const audio = siuuuAudioRef.current
    if (!audio) {
      playInterfaceSound("sparkle")
      return
    }
    try {
      audio.pause()
      audio.currentTime = 0
      const promise = audio.play()
      if (promise) {
        promise.catch((err) => {
          if (err?.name !== "NotAllowedError") {
            playInterfaceSound("sparkle")
          }
        })
      }
    } catch {
      playInterfaceSound("sparkle")
    }
  }, [])

  const triggerCelebrate = React.useCallback(
    (source: "hover" | "click" = "click") => {
      if (
        source === "click" &&
        celebratingRef.current &&
        performance.now() - lastTouchSiuuuRef.current < 450
      ) {
        return
      }
      if (celebrationTimerRef.current) {
        clearTimeout(celebrationTimerRef.current)
      }
      playSiuuuVoice()
      celebratingRef.current = true
      setCelebrating(true)
      if (source === "click" && restingRef.current) {
        setResting(false)
      }
      celebrationTimerRef.current = setTimeout(() => {
        celebratingRef.current = false
        setCelebrating(false)
      }, 1600)
    },
    [playSiuuuVoice]
  )

  // Global custom events so SiteHeader button or shortcuts can control Ronaldo
  React.useEffect(() => {
    const onOpenControls = () => {
      playInterfaceSound("chime")
      setPickerOpen(true)
    }
    const onToggleSleep = () => {
      setResting((prev) => {
        playInterfaceSound(prev ? "toggle" : "droplet")
        return !prev
      })
    }
    const onCelebrate = () => triggerCelebrate()
    const onToggleVisible = () => {
      playInterfaceSound("toggle")
      setVisible((prev) => !prev)
    }

    window.addEventListener("ronaldo:open-controls", onOpenControls)
    window.addEventListener("ronaldo:toggle-sleep", onToggleSleep)
    window.addEventListener("ronaldo:celebrate", onCelebrate)
    window.addEventListener("ronaldo:toggle-visible", onToggleVisible)

    return () => {
      window.removeEventListener("ronaldo:open-controls", onOpenControls)
      window.removeEventListener("ronaldo:toggle-sleep", onToggleSleep)
      window.removeEventListener("ronaldo:celebrate", onCelebrate)
      window.removeEventListener("ronaldo:toggle-visible", onToggleVisible)
    }
  }, [triggerCelebrate])

  // Escape closes picker modal
  React.useEffect(() => {
    if (!pickerOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [pickerOpen])

  // Main cursor-chasing loop (mirrors ramx.in oneko.js dodge & follow physics)
  React.useEffect(() => {
    if (!mounted) return

    const onMouseMove = (e: MouseEvent) => {
      if (restingRef.current || draggingRef.current) return
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const onResize = () => {
      posRef.current.x = Math.min(Math.max(28, posRef.current.x), window.innerWidth - 28)
      posRef.current.y = Math.min(Math.max(28, posRef.current.y), window.innerHeight - 28)
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    window.addEventListener("resize", onResize)

    let rafId = 0
    let lastTick = 0
    let stepTick = 0
    let isStrolling = false

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop)

      if (!visibleRef.current || !actorRef.current) return
      if (now - lastTick < 42) return
      lastTick = now
      stepTick += 1

      if (!draggingRef.current) {
        let tx = mouseRef.current.x
        let ty = mouseRef.current.y

        // Dodge [data-oneko-dodge] obstacles just like ramx.in
        const rects = getDodgeRects()
        for (let i = 0; i < rects.length; i++) {
          if (pointInRect(tx, ty, rects[i])) {
            const p = nearestPointOnBoundary(tx, ty, rects[i])
            tx = p.x
            ty = p.y
            break
          }
        }

        const dx = posRef.current.x - tx
        const dy = posRef.current.y - ty
        const dist = Math.hypot(dx, dy)

        // Calm hysteresis: ignore small pointer adjustments; glide gently only on larger moves
        if (restingRef.current) {
          isStrolling = false
        } else if (!isStrolling && dist > 155) {
          isStrolling = true
        } else if (isStrolling && dist <= 115) {
          isStrolling = false
        }

        if (isStrolling) {
          const speed = Math.min(3.4, Math.max(1.5, dist * 0.028))
          const vx = (dx / dist) * speed
          const vy = (dy / dist) * speed

          let nextX = posRef.current.x - vx
          let nextY = posRef.current.y - vy

          for (let i = 0; i < rects.length; i++) {
            if (pointInRect(nextX, nextY, rects[i])) {
              const b = nearestPointOnBoundary(nextX, nextY, rects[i])
              nextX = b.x
              nextY = b.y
            }
          }

          facingLeftRef.current = vx > 0.35 ? true : vx < -0.35 ? false : facingLeftRef.current

          posRef.current.x = Math.min(window.innerWidth - 26, Math.max(26, nextX))
          posRef.current.y = Math.min(window.innerHeight - 26, Math.max(26, nextY))

          // Subtle calm glide without frantic bouncing
          if (spriteWrapRef.current && !celebratingRef.current) {
            const stride = Math.sin(stepTick * 0.42)
            const lift = Math.abs(Math.cos(stepTick * 0.42)) * -1.4
            const tilt = stride * (facingLeftRef.current ? -1.8 : 1.8)
            spriteWrapRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scaleX(${facingLeftRef.current ? -1 : 1}) rotate(${tilt.toFixed(1)}deg)`
          }

          // Slow ball roll while strolling
          if (ballRef.current && withBallRef.current) {
            ballRotRef.current += facingLeftRef.current ? -9 : 9
            ballRef.current.style.transform = `rotate(${ballRotRef.current % 360}deg)`
          }
        } else {
          // Stay completely still when idle/resting so reading is never distracted
          if (spriteWrapRef.current && !celebratingRef.current) {
            spriteWrapRef.current.style.transform = `translate3d(0, 0, 0) scaleX(${facingLeftRef.current ? -1 : 1}) rotate(0deg)`
          }
        }
      }

      actorRef.current.style.left = `${(posRef.current.x - 28).toFixed(1)}px`
      actorRef.current.style.top = `${(posRef.current.y - 34).toFixed(1)}px`
    }

    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("resize", onResize)
    }
  }, [mounted])

  // Pointer drag + click/double-click + mobile long-press handlers on Ronaldo
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button === 2) return // right-click handled by onContextMenu

    e.stopPropagation()
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)

    const startClientX = e.clientX
    const startClientY = e.clientY
    const startPosX = posRef.current.x
    const startPosY = posRef.current.y
    let moved = false

    let longPressTimer: ReturnType<typeof setTimeout> | null = setTimeout(() => {
      if (!moved && e.pointerType === "touch") {
        draggingRef.current = false
        setIsDragging(false)
        setPickerOpen(true)
      }
    }, 480)

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startClientX
      const dy = moveEvent.clientY - startClientY
      if (Math.hypot(dx, dy) > 6) {
        moved = true
        if (longPressTimer) {
          clearTimeout(longPressTimer)
          longPressTimer = null
        }
        draggingRef.current = true
        setIsDragging(true)
        facingLeftRef.current = dx < -2 ? true : dx > 2 ? false : facingLeftRef.current

        posRef.current.x = Math.min(window.innerWidth - 26, Math.max(26, startPosX + dx))
        posRef.current.y = Math.min(window.innerHeight - 26, Math.max(26, startPosY + dy))
        mouseRef.current = { ...posRef.current }

        if (actorRef.current) {
          actorRef.current.style.left = `${(posRef.current.x - 28).toFixed(1)}px`
          actorRef.current.style.top = `${(posRef.current.y - 34).toFixed(1)}px`
        }
      }
    }

    const onPointerUp = () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer)
        longPressTimer = null
      }
      if (draggingRef.current) {
        draggingRef.current = false
        setIsDragging(false)
      } else if (!moved && e.pointerType !== "mouse") {
        // Mobile tap celebrates
        triggerCelebrate()
      }
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
    }

    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
  }

  // Every so often Ronaldo wishes visitors a merry Christmas and happy New Year
  React.useEffect(() => {
    if (!festive) return
    const timers: ReturnType<typeof setTimeout>[] = []
    const show = (forMs: number) => {
      // Open the bubble on whichever side has more room
      setGreetSide(posRef.current.x > window.innerWidth / 2 ? "left" : "right")
      timers.push(setTimeout(() => setGreetSide(null), forMs))
    }
    timers.push(setTimeout(() => show(7000), 1400))
    const repeat = setInterval(() => show(5500), 28000)
    return () => {
      timers.forEach(clearTimeout)
      clearInterval(repeat)
    }
  }, [festive])

  const activeVariant =
    RONALDO_VARIANTS.find((v) => v.id === variantId) ?? RONALDO_VARIANTS[0]

  if (!mounted) return null

  return (
    <>
      {visible ? (
        <div
          id="ronaldo-companion"
          ref={actorRef}
          role="button"
          tabIndex={0}
          aria-label="Ronaldo cursor companion — touch or click for SIUUU!, drag to move, double-click to rest, right-click for controls"
          title="CR7 Companion · Touch or Click: SIUUU! · Double-click: Rest · Right-click: Controls"
          onPointerEnter={(e) => {
            if (e.pointerType === "touch") return
            if (draggingRef.current || restingRef.current || celebratingRef.current) return
            const now = performance.now()
            if (now - lastTouchSiuuuRef.current < 2400) return
            lastTouchSiuuuRef.current = now
            triggerCelebrate("hover")
          }}
          onMouseDown={(e) => {
            if (e.detail >= 2) e.preventDefault()
          }}
          onPointerDown={handlePointerDown}
          onClick={(e) => {
            e.stopPropagation()
            if (isDragging || e.detail >= 2) return
            if (restingRef.current) {
              // Wait briefly in case a second click makes this a double-click wake toggle
              if (celebrationTimerRef.current) clearTimeout(celebrationTimerRef.current)
              celebrationTimerRef.current = setTimeout(() => {
                triggerCelebrate()
              }, 200)
              return
            }
            triggerCelebrate()
          }}
          data-sound-custom
          onDoubleClick={(e) => {
            e.stopPropagation()
            window.getSelection()?.removeAllRanges()
            if (celebrationTimerRef.current) {
              clearTimeout(celebrationTimerRef.current)
              celebrationTimerRef.current = null
            }
            celebratingRef.current = false
            setCelebrating(false)
            setResting((r) => {
              playInterfaceSound(r ? "toggle" : "droplet")
              return !r
            })
          }}
          onContextMenu={(e) => {
            e.preventDefault()
            e.stopPropagation()
            playInterfaceSound("chime")
            setPickerOpen(true)
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              triggerCelebrate()
            } else if (e.key.toLowerCase() === "c") {
              setPickerOpen(true)
            }
          }}
          style={{
            position: "fixed",
            left: `${posRef.current.x - 28}px`,
            top: `${posRef.current.y - 34}px`,
            zIndex: 99990,
            touchAction: "none",
          }}
          className={cn(
            "group/cr7 select-none selection:bg-transparent [&_img]:select-none outline-none focus-visible:ring-2 focus-visible:ring-foreground/30",
            isDragging ? "cursor-grabbing" : "cursor-pointer"
          )}
        >
          {/* Ronaldo pixel character + attached speech state */}
          <div
            ref={spriteWrapRef}
            className={cn(
              "relative flex items-end justify-center transition-transform duration-150",
              celebrating && "-translate-y-4 scale-115",
              resting && "opacity-75"
            )}
          >
            {celebrating ? (
              <span className="pointer-events-none absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-foreground shadow-sm">
                SIUUU!
              </span>
            ) : resting ? (
              <span className="pointer-events-none absolute -top-6 right-0 z-10 animate-pulse font-mono text-[10px] text-muted-foreground">
                Zzz
              </span>
            ) : null}

            <span
              className={cn(
                "inline-flex items-end justify-center",
                activeVariant.darkInvert && "dark:invert dark:brightness-125"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeVariant.src}
                alt="Ronaldo pixel companion"
                draggable={false}
                style={{
                  imageRendering: "pixelated",
                  filter: activeVariant.filter,
                  height: activeVariant.id === "retro-dot" ? "58px" : "60px",
                  width: "auto",
                }}
                className="pointer-events-none drop-shadow-[0_3px_6px_rgba(0,0,0,0.28)]"
              />
            </span>

            {festive ? (
              <SantaCap
                cell={activeVariant.id === "retro-dot" ? 2.2 : 0.95}
                className="pointer-events-none absolute"
                style={
                  activeVariant.id === "retro-dot"
                    ? { left: 16.3 - SANTA_CAP_BRIM.col * 2.2, top: 6 - SANTA_CAP_BRIM.row * 2.2, transform: "rotate(-6deg)" }
                    : { left: 24.8 - SANTA_CAP_BRIM.col * 0.95, top: 4.2 - SANTA_CAP_BRIM.row * 0.95, transform: "rotate(-8deg)" }
                }
              />
            ) : null}
          </div>

          {/* Holiday greeting, with a pointer aimed at Ronaldo */}
          <AnimatePresence>
            {festive && greetSide && !celebrating && !resting && !isDragging ? (
              <motion.div
                key={greetSide}
                aria-live="polite"
                initial={{ opacity: 0, y: 4, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 2, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "pointer-events-none absolute top-0 z-10 w-max",
                  greetSide === "right" ? "left-full ml-2.5 origin-left" : "right-full mr-2.5 origin-right"
                )}
              >
                <div className="relative rounded-[10px] border border-border bg-card px-2.5 py-1.5 text-foreground shadow-md">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-3 size-2 rotate-45 border-border bg-card",
                      greetSide === "right" ? "-left-[5px] border-b border-l" : "-right-[5px] border-t border-r"
                    )}
                  />
                  <p className="font-mono text-[10.5px] leading-[1.45] font-medium tracking-wide whitespace-nowrap">
                    <span className="text-[#E5484D]">Merry Christmas</span>
                    <br />
                    <span>&amp; Happy New Year {festiveNewYear()}</span>
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Dribbling soccer ball beside Ronaldo's boots */}
          {withBall ? (
            <div
              ref={ballRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 -right-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/studio/ronaldo-ball.png"
                alt=""
                draggable={false}
                style={{ imageRendering: "pixelated" }}
                className="size-4 drop-shadow-xs dark:brightness-110"
              />
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Control & Kit Picker Dialog (ramx.in Choose Neko inspired) */}
      {pickerOpen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Control Ronaldo"
              className="studio-root fixed inset-0 z-[10055] flex items-center justify-center bg-background/75 p-4 backdrop-blur-[2px]"
              onClick={() => setPickerOpen(false)}
            >
              <div
                className="relative w-full max-w-[332px] rounded-[14px] border border-border bg-card p-5 text-foreground shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  aria-label="Close controls"
                  className="absolute right-3 top-3 grid size-7 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                >
                  <X className="size-4" />
                </button>

                <div className="mb-4 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-muted-foreground">
                    CR7 Companion
                  </p>
                  <h2 className="mt-1 font-heading text-[16px] font-medium text-foreground">
                    Choose Kit &amp; Controls
                  </h2>
                </div>

                {/* 3x2 Variant Grid matching ramx.in Choose Neko grid */}
                <div className="grid grid-cols-3 gap-2">
                  {RONALDO_VARIANTS.map((v) => {
                    const selected = variantId === v.id
                    return (
                      <button
                        key={v.id}
                        type="button"
                        data-sound-custom
                        onClick={() => {
                          playInterfaceSound("toggle")
                          setVariantId(v.id)
                          if (!visible) setVisible(true)
                        }}
                        className={cn(
                          "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border p-2.5 transition-all",
                          selected
                            ? "border-foreground bg-surface text-foreground ring-1 ring-foreground/20"
                            : "border-border bg-card/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                        )}
                      >
                        <div className="flex h-11 w-full items-center justify-center">
                          <span
                            className={cn(
                              "inline-flex items-center justify-center",
                              v.darkInvert && "dark:invert dark:brightness-125"
                            )}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={v.src}
                              alt={v.label}
                              style={{
                                imageRendering: "pixelated",
                                filter: v.filter,
                              }}
                              className="h-10 w-auto object-contain"
                            />
                          </span>
                        </div>
                        <span className="font-mono text-[10px] leading-none">
                          {v.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Interactive Action Controls */}
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    data-sound-custom
                    onClick={() => {
                      if (!visible) setVisible(true)
                      setResting((r) => {
                        playInterfaceSound(r ? "toggle" : "droplet")
                        return !r
                      })
                    }}
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border px-2.5 font-mono text-[11px] transition-colors",
                      resting
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-surface text-foreground hover:border-foreground/30"
                    )}
                  >
                    {resting ? (
                      <>
                        <Play className="size-3" />
                        <span>Chase Cursor</span>
                      </>
                    ) : (
                      <>
                        <Moon className="size-3" />
                        <span>Rest / Bench</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    data-sound-custom
                    onClick={() => {
                      playInterfaceSound("toggle")
                      if (!visible) setVisible(true)
                      setWithBall((b) => !b)
                    }}
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border px-2.5 font-mono text-[11px] transition-colors",
                      withBall
                        ? "border-foreground/35 bg-surface text-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <CircleDot className="size-3" />
                    <span>Ball: {withBall ? "On" : "Off"}</span>
                  </button>

                  <button
                    type="button"
                    data-sound-custom
                    onClick={() => {
                      if (!visible) setVisible(true)
                      setPickerOpen(false)
                      triggerCelebrate()
                    }}
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-border bg-surface px-2.5 font-mono text-[11px] text-foreground transition-colors hover:border-foreground/35"
                  >
                    <Zap className="size-3" />
                    <span>SIUUU!</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVisible((v) => !v)}
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-border bg-surface px-2.5 font-mono text-[11px] text-foreground transition-colors hover:border-foreground/35"
                  >
                    {visible ? (
                      <>
                        <EyeOff className="size-3" />
                        <span>Hide CR7</span>
                      </>
                    ) : (
                      <>
                        <Eye className="size-3" />
                        <span>Show CR7</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-center font-mono text-[10px] leading-relaxed text-muted-foreground">
                  Touch or Click: SIUUU! · Drag: Move · 2×Click: Rest · Right-click: Menu
                </p>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  )
}
