"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import {
  LightboxImage,
  LightboxModal,
  SectionHeading,
  SectionReveal,
} from "@/components/portfolio/editorial-primitives"
import { MORE_ABOUT_ME } from "@/lib/portfolio-data"
import { playInterfaceSound } from "@/lib/interface-sounds"
import { cn } from "@/lib/utils"

export function MoreAboutSection() {
  const [view, setView] = React.useState<"index" | "grid">("index")
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null)
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)

  const lightboxItems: LightboxImage[] = React.useMemo(
    () =>
      MORE_ABOUT_ME.map((item) => ({
        src: item.image.src,
        width: item.image.width,
        height: item.image.height,
        alt: item.image.alt,
        title: item.title,
        caption: item.caption,
      })),
    []
  )

  const previewItem =
    hoveredIdx !== null ? MORE_ABOUT_ME[hoveredIdx] : undefined

  return (
    <SectionReveal
      id="about"
      className="relative mx-auto w-full max-w-[632px] px-6 pt-16 sm:pt-20"
    >
      <SectionHeading
        number="04"
        label="More About Me"
        title="Beyond Work"
        stamp="lotus"
        rightSlot={
          <div
            role="group"
            aria-label="View mode"
            className="flex items-center gap-3 font-mono text-[11px]"
          >
            <button
              type="button"
              data-sound-custom
              onClick={() => {
                playInterfaceSound("toggle")
                setView("index")
              }}
              className={cn(
                "cursor-pointer transition-colors",
                view === "index"
                  ? "text-foreground underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Index
            </button>
            <button
              type="button"
              data-sound-custom
              onClick={() => {
                playInterfaceSound("toggle")
                setHoveredIdx(null)
                setView("grid")
              }}
              className={cn(
                "cursor-pointer transition-colors",
                view === "grid"
                  ? "text-foreground underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Grid
            </button>
          </div>
        }
      />

      {view === "index" ? (
        <div className="relative">
          <ul className="divide-y divide-border border-b border-border">
            {MORE_ABOUT_ME.map((item, idx) => (
              <li key={item.title}>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => setLightboxIdx(idx)}
                  className="more-row group/more flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-surface/50 sm:px-2"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="thumb-tile relative size-10 shrink-0 overflow-hidden rounded-[7px] border border-border bg-surface">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        className="size-full object-cover"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-[15px] font-medium text-foreground underline decoration-transparent underline-offset-[3px] transition-[text-decoration-color] duration-150 group-hover/more:decoration-foreground/45">
                        {item.title}
                      </p>
                      <p className="truncate text-[13.5px] text-muted-foreground">
                        {item.caption}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-muted-foreground">
                    <span className="tabular-nums">{item.number}</span>
                    <ArrowUpRight className="size-3.5 opacity-40 transition-all duration-150 group-hover/more:-translate-y-[1px] group-hover/more:translate-x-[1px] group-hover/more:text-foreground group-hover/more:opacity-100" />
                  </div>
                </button>
              </li>
            ))}
          </ul>

          {/* Sticky desktop photo preview rail anchored alongside viewport */}
          {previewItem ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -right-52 hidden w-[184px] lg:block"
            >
              <div className="sticky top-24 border border-border bg-card p-1.5">
                <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
                  <Image
                    src={previewItem.image.src}
                    alt={previewItem.image.alt}
                    width={previewItem.image.width}
                    height={previewItem.image.height}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2 px-1 pt-1.5">
                  <span className="truncate font-heading text-[12px] font-medium text-foreground">
                    {previewItem.title}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                    {previewItem.number}
                  </span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {MORE_ABOUT_ME.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group/gridcard flex cursor-pointer flex-col overflow-hidden rounded-[10px] border border-border bg-card text-left transition-colors hover:border-foreground/30"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  className="size-full object-cover transition-transform duration-300 ease-out group-hover/gridcard:scale-[1.03]"
                />
              </div>
              <div className="border-t border-border p-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate font-heading text-[13.5px] font-medium text-foreground">
                    {item.title}
                  </p>
                  <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                    {item.number}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] leading-[1.45] text-muted-foreground">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      <LightboxModal
        items={lightboxItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </SectionReveal>
  )
}
