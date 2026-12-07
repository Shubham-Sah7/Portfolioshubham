import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Drawing Playground | Lab Experiment | Shubham Sah",
  description:
    "An interactive drawing canvas and digital design playground to sketch, prototype, and play with markers and colors.",
  path: "/lab/playground",
})

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
