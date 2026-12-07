import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Star } from "lucide-react"

import {
  SectionHeading,
  SectionReveal,
} from "@/components/portfolio/editorial-primitives"
import { PROJECTS } from "@/lib/portfolio-data"

export function ProjectsSection() {
  return (
    <SectionReveal
      id="projects"
      className="mx-auto w-full max-w-[632px] px-6 pt-16 sm:pt-20"
    >
      <SectionHeading
        number="02"
        label="Selected Projects"
        title="Projects"
        stamp="chakra"
        rightSlot={
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            01 to 04
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {PROJECTS.map((project) => {
          const primaryLink = project.links[0]
          const previewImage = (
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              className="size-full object-cover transition-transform duration-300 ease-out group-hover/feature:scale-[1.03]"
            />
          )

          return (
            <article key={project.slug} className="feature group/feature flex flex-col">
              {primaryLink ? (
                primaryLink.external ? (
                  <a
                    href={primaryLink.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-border bg-card"
                  >
                    {previewImage}
                  </a>
                ) : (
                  <Link
                    href={primaryLink.href}
                    aria-label={`Read ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-border bg-card"
                  >
                    {previewImage}
                  </Link>
                )
              ) : null}

              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-baseline gap-2">
                  <h3 className="truncate font-heading text-[16px] font-medium tracking-[-0.015em] text-foreground">
                    {project.title}
                  </h3>
                  <span className="hidden truncate font-mono text-[10.5px] text-muted-foreground sm:inline">
                    · {project.category}
                  </span>
                </div>

                {/* Twinkling star + year pill matching kshv.me project metric style */}
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[12px] tabular-nums text-muted-foreground">
                  <span className="relative inline-flex items-center justify-center">
                    <Star className="feature-star size-3 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400" />
                    <svg
                      viewBox="0 0 8 8"
                      aria-hidden="true"
                      className="feature-spark absolute -right-1.5 -top-1.5 size-2"
                    >
                      <path d="M4 0L4.8 3.2L8 4L4.8 4.8L4 8L3.2 4.8L0 4L3.2 3.2Z" />
                    </svg>
                    <svg
                      viewBox="0 0 8 8"
                      aria-hidden="true"
                      className="feature-spark feature-spark-late absolute -bottom-1 -left-1.5 size-1.5"
                    >
                      <path d="M4 0L4.8 3.2L8 4L4.8 4.8L4 8L3.2 4.8L0 4L3.2 3.2Z" />
                    </svg>
                  </span>
                  <span>{project.year}</span>
                </span>
              </div>

              <p className="mt-1.5 text-[14px] leading-[1.58] text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
                {project.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group/plink inline-flex items-center gap-1 font-medium text-foreground underline decoration-foreground/25 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 hover:decoration-foreground"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover/plink:-translate-y-[1px] group-hover/plink:translate-x-[1px] group-hover/plink:text-foreground" />
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="group/plink inline-flex items-center gap-1 font-medium text-foreground underline decoration-foreground/25 underline-offset-[4px] transition-[color,text-decoration-color] duration-150 hover:decoration-foreground"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover/plink:translate-x-[2px] group-hover/plink:text-foreground" />
                    </Link>
                  )
                )}
              </div>
            </article>
          )
        })}
      </div>
    </SectionReveal>
  )
}
