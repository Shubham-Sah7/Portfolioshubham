import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Creation of Adam | Lab Experiment | Shubham Sah",
  description:
    "An interactive architectural blueprint rendering of Michelangelo's Creation of Adam, featuring pointer tracking, SVG dimension annotations, and synthesized audio.",
  path: "/lab/creation",
})

export default function CreationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
