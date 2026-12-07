import type { Metadata } from "next"
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif, Inter } from "next/font/google"
import "./globals.css"
import PostHogProvider from "./components/layout/PostHogProvider"
import { ThemeProvider } from "@/components/theme-provider"
import { PortfolioEditionProvider } from "@/components/portfolio-switcher/edition-provider"
import { LayoutChrome } from "@/components/portfolio-switcher/layout-chrome"
import { PROFILE } from "@/lib/portfolio-data"
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from "@/lib/seo"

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // ── Open Graph (inherited fallback when a route has no custom OG metadata) ─
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: DEFAULT_TITLE,
      },
    ],
  },

  // ── Twitter / X Card ─────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    creator: TWITTER_HANDLE,
    site: TWITTER_HANDLE,
    images: ["/opengraph-image.png"],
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
      "max-video-preview": -1,
    },
  },

  keywords: [
    "Product Designer",
    "Senior Product Designer",
    "Design Engineer",
    "UI UX Designer",
    "AI Product Design",
    "SaaS Design",
    "Fintech Design",
    "HealthTech UX",
    "Enterprise UX",
    "Design Systems",
    "IIT Patna",
    "Bengaluru Product Designer",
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
                  "@graph": [
                    {
                      "@type": "Person",
                      "@id": `${SITE_URL}/#person`,
                      name: SITE_NAME,
                      alternateName: PROFILE.socials.github.handle,
                      jobTitle: "Senior Product Designer & Design Engineer",
                      url: SITE_URL,
                      image: `${SITE_URL}${PROFILE.portrait.src}`,
                      email: `mailto:${PROFILE.email}`,
                      address: {
                        "@type": "PostalAddress",
                        addressLocality: "Bengaluru",
                        addressRegion: "Karnataka",
                        addressCountry: "IN",
                      },
                      alumniOf: {
                        "@type": "CollegeOrUniversity",
                        name: "Indian Institute of Technology Patna",
                        alternateName: "IIT Patna",
                      },
                      sameAs: [
                        PROFILE.socials.linkedin.href,
                        PROFILE.socials.behance.href,
                        PROFILE.socials.twitter.href,
                        PROFILE.socials.github.href,
                        PROFILE.socials.instagram.href,
                      ],
                      description: DEFAULT_DESCRIPTION,
                      knowsAbout: [
                        "Product Design",
                        "Design Engineering",
                        "User Experience Design",
                        "User Interface Design",
                        "Design Systems",
                        "AI Product Design",
                        "SaaS Product Design",
                        "Fintech UX",
                        "HealthTech UX",
                      ],
                    },
                    {
                      "@type": "WebSite",
                      "@id": `${SITE_URL}/#website`,
                      url: SITE_URL,
                      name: `${SITE_NAME} Portfolio`,
                      description: DEFAULT_DESCRIPTION,
                      inLanguage: "en",
                      publisher: { "@id": `${SITE_URL}/#person` },
                    },
                  ],
                }),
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
