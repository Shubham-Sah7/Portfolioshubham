"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import {
  LightboxImage,
  LightboxModal,
  ThemeToggle,
} from "@/components/portfolio/editorial-primitives"
import { PROFILE, VITY_CASE_STUDY } from "@/lib/portfolio-data"

export function VityCaseStudyClient() {
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null)

  const galleryImages: LightboxImage[] = React.useMemo(() => {
    const list: LightboxImage[] = [
      {
        src: VITY_CASE_STUDY.heroImage.src,
        width: VITY_CASE_STUDY.heroImage.width,
        height: VITY_CASE_STUDY.heroImage.height,
        alt: VITY_CASE_STUDY.heroImage.alt,
        title: "Maximem Vity",
        caption: VITY_CASE_STUDY.heroImage.caption,
      },
    ]
    for (const sec of VITY_CASE_STUDY.sections) {
      for (const item of sec.items) {
        list.push({
          src: item.image.src,
          width: item.image.width,
          height: item.image.height,
          alt: item.image.alt,
          title: item.title,
          caption: item.copy,
        })
      }
    }
    return list
  }, [])

  const getImageIndex = (src: string) =>
    galleryImages.findIndex((img) => img.src === src)

  return (
    <div className="studio-root min-h-screen bg-background font-sans text-foreground antialiased">
      <header className="mx-auto flex w-full max-w-[680px] items-center justify-between gap-4 border-b border-border px-6 pb-4 pt-10 sm:pt-14">
        <Link
          href="/?edition=studio#projects"
          className="group/back inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-150 group-hover/back:-translate-x-[2px]" />
          <span>Back to Selected Works</span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={VITY_CASE_STUDY.liveProductUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Live Product</span>
            <ArrowUpRight className="size-3" />
          </a>
          <a
            href={VITY_CASE_STUDY.prototypeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11.5px] text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            <span>See Prototype</span>
            <ArrowUpRight className="size-3" />
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[680px] px-6 py-12 sm:py-16">
        <article className="space-y-14">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
              {VITY_CASE_STUDY.eyebrow}
            </p>
            <h1 className="font-heading text-[28px] font-medium leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[34px]">
              {VITY_CASE_STUDY.title}
            </h1>
            <p className="text-[16px] leading-[1.68] text-muted-foreground">
              {VITY_CASE_STUDY.intro}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[12px] border border-border bg-surface p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                {VITY_CASE_STUDY.problem.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-[16px] font-medium text-foreground">
                {VITY_CASE_STUDY.problem.title}
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">
                {VITY_CASE_STUDY.problem.copy}
              </p>
            </div>

            <div className="rounded-[12px] border border-border bg-card p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                {VITY_CASE_STUDY.approach.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-[16px] font-medium text-foreground">
                {VITY_CASE_STUDY.approach.title}
              </h2>
              <ul className="mt-3 space-y-2 text-[13.5px] text-muted-foreground">
                {VITY_CASE_STUDY.approach.steps.map((step) => (
                  <li key={step.number} className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-foreground">
                      {step.number}
                    </span>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="space-y-2.5">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group/heroimg relative block w-full cursor-zoom-in overflow-hidden rounded-[12px] border border-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
            >
              <Image
                src={VITY_CASE_STUDY.heroImage.src}
                alt={VITY_CASE_STUDY.heroImage.alt}
                width={VITY_CASE_STUDY.heroImage.width}
                height={VITY_CASE_STUDY.heroImage.height}
                priority
                className="w-full object-cover transition-transform duration-300 group-hover/heroimg:scale-[1.015]"
              />
            </button>
            <figcaption className="flex items-center justify-between gap-4 font-mono text-[11.5px] text-muted-foreground">
              <span>{VITY_CASE_STUDY.heroImage.caption}</span>
              <span>Click to enlarge</span>
            </figcaption>
          </figure>

          {VITY_CASE_STUDY.sections.map((sec) => (
            <section
              key={sec.number}
              className="space-y-6 border-t border-border pt-10"
            >
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
                  {sec.number} {sec.label}
                </p>
                <h2 className="font-heading text-[21px] font-medium tracking-[-0.02em] text-foreground">
                  {sec.title}
                </h2>
                <p className="text-[15px] leading-[1.65] text-muted-foreground">
                  {sec.copy}
                </p>
              </div>

              <div className="space-y-8">
                {sec.items.map((item) => (
                  <div key={item.title} className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(getImageIndex(item.image.src))}
                      className="group/img block w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25"
                    >
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        className="w-full object-cover transition-transform duration-300 group-hover/img:scale-[1.015]"
                      />
                    </button>
                    <div className="space-y-1">
                      <h3 className="font-heading text-[15.5px] font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-muted-foreground">
                        {item.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-l-2 border-foreground/30 pl-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                  {sec.calloutLabel}
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-foreground/90">
                  {sec.calloutText}
                </p>
              </div>
            </section>
          ))}

          <section className="space-y-6 border-t border-border pt-10">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted-foreground">
                04 PRODUCT EXPERIENCE
              </p>
              <h2 className="font-heading text-[21px] font-medium tracking-[-0.02em] text-foreground">
                A clear promise. Three critical principles.
              </h2>
              <p className="text-[15px] leading-[1.65] text-muted-foreground">
                Designing a personal memory product meant balancing usefulness,
                transparency and user control.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {VITY_CASE_STUDY.principles.map((p) => (
                <div key={p.code} className="py-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                    {p.code}
                  </p>
                  <h3 className="mt-1 font-heading text-[15.5px] font-medium text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.6] text-muted-foreground">
                    {p.copy}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="py-4 font-heading text-[20px] leading-[1.45] tracking-[-0.015em] text-foreground">
              {VITY_CASE_STUDY.closingQuote}
            </blockquote>
            <p className="text-[15px] leading-[1.65] text-muted-foreground">
              {VITY_CASE_STUDY.closingCopy}
            </p>
          </section>

          <footer className="flex flex-col justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted-foreground">
                EXPLORE THE PRODUCT
              </p>
              <p className="mt-1 font-heading text-[16px] font-medium text-foreground">
                Ready to give your AI a memory?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={VITY_CASE_STUDY.prototypeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 border border-foreground bg-foreground px-4 font-mono text-[11.5px] uppercase tracking-[0.06em] text-background transition-opacity hover:opacity-85"
              >
                <span>Open Prototype</span>
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={VITY_CASE_STUDY.liveProductUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 border border-border px-4 font-mono text-[11.5px] uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-surface"
              >
                <span>Live Product</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </footer>
        </article>
      </main>

      <div className="mx-auto w-full max-w-[680px] border-t border-border px-6 pb-20 pt-8 font-mono text-[11.5px] text-muted-foreground sm:pb-24">
        © 2026 {PROFILE.name}
      </div>

      <LightboxModal
        items={galleryImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  )
}
