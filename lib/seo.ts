import type { Metadata } from "next"

export const SITE_URL = "https://shubhamsah.com"
export const SITE_NAME = "Shubham Sah"
export const TWITTER_HANDLE = "@Shubhammcr7_"

export const DEFAULT_TITLE =
  "Shubham Sah — Senior Product Designer & Design Engineer"
export const DEFAULT_DESCRIPTION =
  "Senior Product Designer with 6+ years of experience crafting AI, SaaS, Fintech, Enterprise, and Health-Tech products from 0 to 1. MBA in AI & Product Management at IIT Patna."

interface PageSeoOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: {
    url: string
    width?: number
    height?: number
    alt?: string
  }
  type?: "website" | "article" | "profile"
  noIndex?: boolean
}

export function getCanonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
  noIndex = false,
}: PageSeoOptions): Metadata {
  const canonicalUrl = getCanonicalUrl(path)
  const ogImage = image ?? {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: title,
  }

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage.url],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  }
}
