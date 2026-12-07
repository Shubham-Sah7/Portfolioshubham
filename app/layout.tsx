import type { Metadata } from "next"
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif, Inter } from "next/font/google"
import "./globals.css"
import PostHogProvider from "./components/layout/PostHogProvider"
import { ThemeProvider } from "@/components/theme-provider"
import { PortfolioEditionProvider } from "@/components/portfolio-switcher/edition-provider"
import { LayoutChrome } from "@/components/portfolio-switcher/layout-chrome"

const inter = Inter({
  subsets: ["latin"],
  variable: "--studio-sans",
  display: "swap",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--studio-heading",
  display: "swap",
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--studio-serif",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--studio-mono",
  display: "swap",
})

// Hardcoded to production domain - prevents Vercel preview URLs leaking into OG tags
const siteUrl = 'https://shubhamsah.com'

const title       = "Shubham Sah - Senior Product Designer"
const description = "Senior Product Designer with 5+ years of experience designing AI, SaaS, Fintech, and Enterprise products. Building products from 0→1 and scaling experiences used by thousands."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title,
  description,

  // ── Canonical URL ────────────────────────────────────────────
  alternates: {
    canonical: siteUrl,
  },

  // ── Open Graph (LinkedIn, Slack, Discord, WhatsApp, Facebook) ─
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Shubham Sah",
    locale: "en_US",
    type: "website",
  },

  // ── Twitter / X Card ─────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@Shubhammcr7_",
    site: "@Shubhammcr7_",
  },

  // ── Search engines ───────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  keywords: [
    "Product Designer",
    "Senior Product Designer",
    "UI UX Designer",
    "AI Product Design",
    "SaaS Design",
    "Fintech Design",
    "Enterprise UX",
    "Design Systems",
    "Shubham Sah",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable} bg-[#FEFBF4]`}
    >
      <body className={`${inter.className} bg-[#FEFBF4] min-h-screen`} suppressHydrationWarning>
        <ThemeProvider>
          <PostHogProvider>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Person",
                  "name": "Shubham Sah",
                  "jobTitle": "Senior Product Designer",
                  "url": "https://shubhamsah.com",
                  "sameAs": [
                    "https://www.linkedin.com/in/shubhamdesign/",
                    "https://www.behance.net/shubhamsah2",
                    "https://x.com/Shubhammcr7_",
                    "https://github.com/Shubham-Sah7",
                    "https://www.instagram.com/designseven07_/"
                  ],
                  "description": "Senior Product Designer specializing in AI, SaaS, Fintech, and Enterprise systems.",
                  "knowsAbout": [
                    "Product Design",
                    "User Experience Design",
                    "User Interface Design",
                    "Design Systems",
                    "AI Product Design",
                    "Fintech SaaS Design"
                  ]
                })
              }}
            />
            <PortfolioEditionProvider>
              <LayoutChrome>{children}</LayoutChrome>
            </PortfolioEditionProvider>
          </PostHogProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
