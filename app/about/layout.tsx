import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "About | Shubham Sah — Senior Product Designer",
  description:
    "Learn more about Shubham Sah's product design background, philosophy, 6+ years of experience building GenAI, SaaS, Healthcare, and Fintech platforms, and IIT Patna credentials.",
  path: "/about",
  type: "profile",
  keywords: [
    "Shubham Sah About",
    "Senior Product Designer India",
    "IIT Patna MBA AI Product Management",
    "Product Design Philosophy",
    "Design Community Bengaluru",
  ],
})

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
