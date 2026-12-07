import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Sandbox & Experiments | Shubham Sah",
  description:
    "Interactive design experiments, brand identity explorations, product proposals, and 3D frontend prototypes built by Shubham Sah.",
  path: "/sandbox",
  keywords: [
    "Design Sandbox",
    "Interactive Prototypes",
    "Brand Identity Explorations",
    "Product Design Experiments",
    "Shubham Sah",
  ],
})

export default function SandboxLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
