import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Color Memory Game | Lab Experiment | Shubham Sah",
  description:
    "An interactive perceptual color-matching memory experiment testing hue, saturation, and brightness recall.",
  path: "/lab/color",
})

export default function ColorLabLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
