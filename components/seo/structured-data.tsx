import { SITE_NAME, SITE_URL, getCanonicalUrl } from "@/lib/seo"

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function CaseStudyJsonLd({
  title,
  description,
  path,
  imagePath = "/opengraph-image.png",
  category,
  datePublished,
}: {
  title: string
  description: string
  path: string
  imagePath?: string
  category?: string
  datePublished?: string
}) {
  const url = getCanonicalUrl(path)
  const absoluteImage = imagePath.startsWith("http")
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`

  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            "@id": `${url}#work`,
            name: title,
            headline: title,
            description,
            url,
            image: absoluteImage,
            inLanguage: "en",
            ...(category ? { genre: category } : {}),
            ...(datePublished ? { datePublished } : {}),
            author: { "@id": `${SITE_URL}/#person` },
            creator: { "@id": `${SITE_URL}/#person` },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: SITE_NAME,
                item: SITE_URL,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: title,
                item: url,
              },
            ],
          },
        ],
      }}
    />
  )
}
