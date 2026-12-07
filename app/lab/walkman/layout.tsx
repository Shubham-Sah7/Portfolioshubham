import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "3D YouTube Walkman | Lab Experiment | Shubham Sah",
  description:
    "An interactive 3D WebGL cassette Walkman powered by React Three Fiber and the YouTube IFrame Player API.",
  path: "/lab/walkman",
  image: {
    url: "/images/lab/walkman-thumnail.png",
    width: 1200,
    height: 630,
    alt: "3D YouTube Walkman WebGL experiment",
  },
})

export default function WalkmanLabLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
