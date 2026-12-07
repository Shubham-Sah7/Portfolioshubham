import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Interactive QR Hardware Studio | Lab Experiment | Shubham Sah",
  description:
    "An interactive hardware-inspired custom QR code designer featuring custom module geometries, finder eyes, gradients, and textures.",
  path: "/lab/qr-device",
  image: {
    url: "/images/lab/qr-device-thumnail.png",
    width: 1200,
    height: 630,
    alt: "Interactive QR Hardware Studio preview",
  },
})

export default function QrDeviceLabLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
