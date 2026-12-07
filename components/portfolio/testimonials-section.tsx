import Image from "next/image"

import {
  SectionHeading,
  SectionReveal,
} from "@/components/portfolio/editorial-primitives"
import { TESTIMONIALS } from "@/lib/portfolio-data"

export function TestimonialsSection() {
  return (
    <SectionReveal
      id="testimonials"
      className="mx-auto w-full max-w-[632px] px-6 pt-16 sm:pt-20"
    >
      <SectionHeading
        number="06"
        label="Testimonials"
        title="Founders Say"
        stamp="laurel"
        rightSlot={
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            01 to 03
          </span>
        }
      />

      <div className="divide-y divide-border border-b border-border">
        {TESTIMONIALS.map((item) => (
          <figure key={item.name} className="py-6 first:pt-2">
            <div className="flex items-start gap-4">
              <span className="mt-1 hidden font-mono text-[11px] tabular-nums text-muted-foreground sm:inline">
                {item.number}
              </span>
              <div className="min-w-0 flex-1">
                <blockquote className="text-[15.5px] leading-[1.7] text-foreground/95">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-4 flex items-center gap-3">
                  <div className="relative size-8 shrink-0 overflow-hidden rounded-full border border-border bg-surface">
                    <Image
                      src={item.avatar.src}
                      alt={item.name}
                      width={item.avatar.width}
                      height={item.avatar.height}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-[14px] font-medium text-foreground">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-muted-foreground">
                      {item.designation}
                    </p>
                  </div>
                </figcaption>
              </div>
            </div>
          </figure>
        ))}
      </div>
    </SectionReveal>
  )
}
