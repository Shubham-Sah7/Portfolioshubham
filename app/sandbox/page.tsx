"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import {
  LightboxImage,
  LightboxModal,
  ThemeToggle,
} from "@/components/portfolio/editorial-primitives"
import { DESIGN_PROPOSALS, PROFILE } from "@/lib/portfolio-data"

interface CanvasArtifact {
  id: string
  number: string
  title: string
  category: string
  description: string
  image: {
    src: string
    width: number
    height: number
    alt: string
  }
  mode: "darkMark" | "diagram" | "wordmark" | "adamPair" | "wheel"
  href?: string
  isInternalRoute?: boolean
}

const ARTIFACTS: CanvasArtifact[] = [
  {
    id: "symita-mark",
    number: "01",
    title: "Symita Brand Mark",
    category: "Visual Identity",
    description: "Primary icon mark crafted for AI maternal health platform.",
    image: {
      src: "/images/Visuals/symita-V/symita-icon.png",
      width: 270,
      height: 270,
      alt: "Symita brand mark",
    },
    mode: "darkMark",
  },
  {
    id: "symita-alt",
    number: "02",
    title: "Symita Alternate Logomark",
    category: "Visual Identity",
    description: "Alternate emerald lockup revealed on interaction.",
    image: {
      src: "/images/Visuals/symita-V/symita-logomark-06.png",
      width: 418,
      height: 418,
      alt: "Symita green alternate logomark",
    },
    mode: "darkMark",
  },
  {
    id: "symita-grid",
    number: "03",
    title: "Symita Construction Grid",
    category: "Geometry",
    description: "Optical balance & underlying circular geometry.",
    image: {
      src: "/images/Visuals/symita-V/symita-grid.png",
      width: 1024,
      height: 1024,
      alt: "Symita logo construction grid",
    },
    mode: "diagram",
  },
  {
    id: "symita-type",
    number: "04",
    title: "Symita Wordmark Lockup",
    category: "Typography",
    description: "Primary & monochrome typographic wordmark lockups.",
    image: {
      src: "/images/Visuals/symita-V/symita-pink.png",
      width: 1314,
      height: 270,
      alt: "Symita pink wordmark",
    },
    mode: "wordmark",
  },
  {
    id: "adam-study",
    number: "05",
    title: "Creation of Adam Study",
    category: "Lab Exp. 07",
    description: "Interactive cursor-alignment study between both hands.",
    image: {
      src: "/images/lab/hand_god_sketch.png",
      width: 1024,
      height: 1024,
      alt: "Creation of Adam hands sketch study",
    },
    mode: "adamPair",
    href: "/lab/creation",
    isInternalRoute: true,
  },
  {
    id: "color-recall",
    number: "06",
    title: "Color Recall Game",
    category: "Lab Experiment",
    description:
      "Humans can’t reliably recall colors. Recreate five colors from memory.",
    image: {
      src: "/images/HomeImages/color-wheel.webp",
      width: 320,
      height: 320,
      alt: "Color Recall wheel",
    },
    mode: "wheel",
    href: "/lab/color",
    isInternalRoute: true,
  },
]

export default function SandboxPage() {
  const router = useRouter()
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && lightboxIdx === null) {
        router.push("/?edition=studio")
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [lightboxIdx, router])

  const lightboxImages: LightboxImage[] = React.useMemo(
    () =>
      ARTIFACTS.map((a) => ({
        src: a.image.src,
        width: a.image.width,
        height: a.image.height,
        alt: a.image.alt,
        title: a.title,
        caption: a.description,
        backdrop:
          a.mode === "darkMark"
            ? "ink"
            : a.mode === "wordmark"
              ? "paper"
              : "surface",
        invertInDark: a.mode === "diagram",
        blendSketch: a.mode === "adamPair",
      })),
    []
  )

  return (
    <div
      className="studio-root min-h-screen bg-surface font-sans text-foreground antialiased"
      style={{
        backgroundImage:
          "radial-gradient(var(--dot-grid) 1px, transparent 1.2px)",
        backgroundSize: "24px 24px",
      }}
    >
      <header className="mx-auto flex w-full max-w-[920px] items-center justify-between gap-4 px-6 pb-4 pt-8 sm:pt-12">
        <div className="flex items-center gap-3">
          <Link
            href="/?edition=studio"
            aria-label="Back home"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground transition-transform duration-150 hover:bg-background active:scale-[0.96]"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              Sandbox Archive
            </p>
            <h1 className="flex flex-wrap items-center gap-x-2 font-heading text-[16px] font-medium text-foreground">
              <span>{PROFILE.name}</span>
              <span aria-hidden="true" className="text-muted-foreground">
                ·
              </span>
              <span>Visual Explorations &amp; Lab</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
            Press Esc to go back
          </span>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto w-full max-w-[920px] px-6 pb-24 pt-6 sm:pb-28">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARTIFACTS.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-[14px] border border-border bg-card"
            >
              {item.mode === "adamPair" ? (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="relative flex aspect-square w-full cursor-zoom-in items-center justify-center overflow-hidden bg-surface p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground/25"
                >
                  <div className="flex w-full items-center justify-center">
                    <div className="relative flex h-36 w-1/2 items-center justify-end overflow-hidden">
                      <Image
                        src="/images/lab/hand_god_sketch.png"
                        alt="Hand of God sketch"
                        width={1024}
                        height={1024}
                        className="aspect-square h-full w-auto object-contain brightness-[1.09] contrast-[1.18] mix-blend-multiply dark:brightness-[1.1] dark:contrast-[1.22] dark:invert dark:mix-blend-screen"
                      />
                    </div>
                    <div className="relative flex h-36 w-1/2 items-center justify-start overflow-hidden">
                      <Image
                        src="/images/lab/hand_adam_sketch.png"
                        alt="Hand of Adam sketch"
                        width={1024}
                        height={1024}
                        style={{ clipPath: "inset(0 0 0 13.5%)" }}
                        className="-ml-[13.5%] aspect-square h-full w-auto object-contain brightness-[1.09] contrast-[1.18] mix-blend-multiply dark:brightness-[1.1] dark:contrast-[1.22] dark:invert dark:mix-blend-screen"
                      />
                    </div>
                  </div>
                </button>
              ) : item.mode === "wordmark" ? (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="flex aspect-square w-full cursor-zoom-in flex-col items-center justify-center gap-5 bg-[#fafafa] p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#111111]/30"
                >
                  <Image
                    src="/images/Visuals/symita-V/symita-pink.png"
                    alt="Symita pink wordmark"
                    width={1314}
                    height={270}
                    className="h-7 w-auto object-contain"
                  />
                  <Image
                    src="/images/Visuals/symita-V/symita-blue.png"
                    alt="Symita blue wordmark"
                    width={1367}
                    height={281}
                    className="h-7 w-auto object-contain"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`relative flex aspect-square w-full cursor-zoom-in items-center justify-center overflow-hidden p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground/25 ${
                    item.mode === "darkMark"
                      ? "bg-[#121024]"
                      : item.mode === "diagram"
                        ? "bg-white dark:bg-[#141414]"
                        : "bg-surface"
                  }`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="eager"
                    className={
                      item.mode === "darkMark"
                        ? "h-28 w-28 object-contain transition-transform duration-300 hover:scale-[1.03]"
                        : item.mode === "diagram"
                          ? "max-h-full w-auto object-contain transition-transform duration-300 hover:scale-[1.03] dark:invert"
                          : "h-28 w-28 object-contain transition-transform duration-300 hover:scale-[1.03]"
                    }
                  />
                </button>
              )}

              <div className="flex flex-1 flex-col justify-between gap-2 border-t border-border p-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground">
                      {item.number} · {item.category}
                    </span>
                    {item.href ? (
                      item.isInternalRoute ? (
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-muted-foreground hover:text-foreground"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="size-3" />
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-muted-foreground hover:text-foreground"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="size-3" />
                        </a>
                      )
                    ) : null}
                  </div>
                  <h2 className="mt-1 font-heading text-[15px] font-medium text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[13px] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-12 border border-border bg-card p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
            Interactive Web Labs &amp; Design Proposals
          </p>
          <div className="mt-4 divide-y divide-border border-t border-border">
            {DESIGN_PROPOSALS.map((proposal) => (
              <a
                key={proposal.title}
                href={proposal.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] transition-colors hover:text-[var(--select)]"
              >
                <div>
                  <p className="font-medium text-foreground">{proposal.title}</p>
                  <p className="text-[13px] text-muted-foreground">
                    {proposal.description}
                  </p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
              </a>
            ))}
            <Link
              href="/lab/playground"
              className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] transition-colors hover:text-[var(--select)]"
            >
              <div>
                <p className="font-medium text-foreground">
                  Drawing Playground (Full Canvas)
                </p>
                <p className="text-[13px] text-muted-foreground">
                  Autosaves · ⌘Z undo · P, M, R, E tools &amp; PNG export
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
            <Link
              href="/lab/walkman"
              className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] transition-colors hover:text-[var(--select)]"
            >
              <div>
                <p className="font-medium text-foreground">
                  3D Sony Walkman Player
                </p>
                <p className="text-[13px] text-muted-foreground">
                  Interactive 3D Sony TPS-L2 stereo cassette player with YouTube
                  URL playback
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
            <Link
              href="/lab/qr-device"
              className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] transition-colors hover:text-[var(--select)]"
            >
              <div>
                <p className="font-medium text-foreground">
                  Hardware QR Device
                </p>
                <p className="text-[13px] text-muted-foreground">
                  Tactile hardware-style QR generator with textures, presets &amp;
                  audio feedback
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
            <Link
              href="/unplugged/table"
              className="flex items-center justify-between gap-4 py-3.5 text-[14.5px] transition-colors hover:text-[var(--select)]"
            >
              <div>
                <p className="font-medium text-foreground">
                  Corner Table (Unplugged)
                </p>
                <p className="text-[13px] text-muted-foreground">
                  Physical woodworking experiment: cut, assembled, and finished
                  from scratch
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          </div>
        </section>
      </div>

      <LightboxModal
        items={lightboxImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  )
}
