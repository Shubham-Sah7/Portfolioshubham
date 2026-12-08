import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

const SITEMAP_ENTRIES: {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  priority: number
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/works/vity", changeFrequency: "monthly", priority: 0.9 },
  { path: "/works/zumlo", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/sandbox", changeFrequency: "monthly", priority: 0.85 },
  { path: "/works/blumeHealth", changeFrequency: "monthly", priority: 0.85 },
  { path: "/works/skillRadius", changeFrequency: "monthly", priority: 0.85 },
  { path: "/works/skinSage", changeFrequency: "monthly", priority: 0.85 },
  { path: "/works/smartNation", changeFrequency: "monthly", priority: 0.85 },
  {
    path: "/works/abhiyantrikWebsite",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  { path: "/unplugged/table", changeFrequency: "yearly", priority: 0.7 },
  { path: "/lab/playground", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lab/creation", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lab/walkman", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lab/qr-device", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lab/color", changeFrequency: "monthly", priority: 0.7 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return SITEMAP_ENTRIES.map(({ path, changeFrequency, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
