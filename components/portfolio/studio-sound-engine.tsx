"use client"

import * as React from "react"

import { playInterfaceSound } from "@/lib/interface-sounds"

const INTERACTIVE_SELECTOR =
  'button:not([disabled]):not([data-sound-silent]), a[href]:not([data-sound-silent]), [role="button"]:not([data-sound-silent]), [role="tab"]:not([data-sound-silent])'

/**
 * Attaches subtle Web Audio tactile click feedback across interactive
 * elements in the Studio edition while specific components add semantic
 * cues (`toggle`, `success`, `sparkle`, `chime`, `droplet`, `tick`).
 */
export function StudioSoundEngine() {
  React.useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.button === 2) return
      const target = event.target as HTMLElement | null
      const el = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null
      if (!el) return

      // Controls with explicit semantic sounds on pointer/click can tag data-sound-custom
      if (el.hasAttribute("data-sound-custom")) return
      playInterfaceSound("press")
    }

    document.addEventListener("pointerdown", onPointerDown, true)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true)
    }
  }, [])

  return null
}
