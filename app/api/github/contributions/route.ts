import { NextResponse } from "next/server"

import {
  FALLBACK_GITHUB_CONTRIBUTIONS,
  parseGitHubContributionsHtml,
} from "@/lib/github-contributions"
import { PROFILE } from "@/lib/portfolio-data"

export const revalidate = 3600

const GITHUB_HANDLE_RE = /^[A-Za-z0-9-]{1,39}$/

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const requestedUser = searchParams.get("username")?.trim()
  const username =
    requestedUser && GITHUB_HANDLE_RE.test(requestedUser)
      ? requestedUser
      : PROFILE.socials.github.handle

  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: {
        Accept: "text/html",
        "User-Agent": "shubhamsah-portfolio",
      },
      next: { revalidate: 3600 },
    })

    if (res.ok) {
      const html = await res.text()
      const parsed = parseGitHubContributionsHtml(html, username)
      if (parsed) {
        return NextResponse.json(parsed, {
          headers: {
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          },
        })
      }
    }
  } catch {
    // Fall back gracefully to verified local contribution snapshot
  }

  return NextResponse.json(FALLBACK_GITHUB_CONTRIBUTIONS, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
    },
  })
}
