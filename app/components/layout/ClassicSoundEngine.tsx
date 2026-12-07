"use client"

import * as React from "react"

import { playInterfaceSound } from "@/lib/interface-sounds"

const INTERACTIVE_SELECTOR =
  'button:not([disabled]):not([data-sound-silent]), a[href]:not([data-sound-silent]), [role="button"]:not([data-sound-silent]), [role="tab"]:not([data-sound-silent])'

/**
 * Curated acoustic feedback for the Classic portfolio edition:
 * warm parchment-and-stone taps on interactive controls plus soft brushed
 * paper swells when moving across featured cards.
 */
export function ClassicSoundEngine() {
  React.useEffect(() => {
    let activeHoverCard: Element | null = null

    const onPointerDown = (event: PointerEvent) => {
      if (event.button === 2) return
      const target = event.target as HTMLElement | null
      const el = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null
      if (!el || el.hasAttribute("data-sound-custom")) return

      const isWeightedCta =
        el.tagName === "A" ||
        el.className.includes("border-zinc-950") ||
        el.className.includes("border-zinc-900")

      playInterfaceSound(isWeightedCta ? "stonePress" : "parchmentTap")
    }

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const target = event.target as HTMLElement | null
      const card = target?.closest("[data-sound-hover]") ?? null

      if (!card) {
        activeHoverCard = null
        return
      }
      if (card === activeHoverCard) return

      activeHoverCard = card
      playInterfaceSound("paperBrush")
    }

    document.addEventListener("pointerdown", onPointerDown, true)
    document.addEventListener("pointerover", onPointerOver, true)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true)
      document.removeEventListener("pointerover", onPointerOver, true)
    }
  }, [])

  return null
}
