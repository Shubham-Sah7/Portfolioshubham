export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export interface ContributionDay {
  date: string
  level: ContributionLevel
  count: number
}

export interface GitHubContributionPayload {
  username: string
  totalContributions: number
  days: ContributionDay[]
  source: "live" | "snapshot"
}

export interface MonthLabel {
  label: string
  weekIndex: number
}

const MONTH_ABBR = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const

/** Verified non-zero contribution snapshot for Shubham-Sah7 (2025-12-07..2026-12-07 = 461). */
const SNAPSHOT_START_DATE = "2025-12-07"
const SNAPSHOT_END_DATE = "2026-12-07"
const SNAPSHOT_NONZERO: ReadonlyArray<[string, ContributionLevel, number]> = [
  ["2026-04-03", 1, 3],
  ["2026-04-05", 1, 2],
  ["2026-04-06", 2, 14],
  ["2026-04-07", 1, 2],
  ["2026-04-22", 1, 1],
  ["2026-04-29", 1, 5],
  ["2026-05-03", 2, 15],
  ["2026-05-05", 1, 11],
  ["2026-05-11", 1, 2],
  ["2026-05-27", 1, 1],
  ["2026-05-28", 1, 2],
  ["2026-05-29", 2, 14],
  ["2026-05-30", 2, 15],
  ["2026-05-31", 1, 1],
  ["2026-06-01", 2, 23],
  ["2026-06-02", 1, 3],
  ["2026-06-03", 1, 4],
  ["2026-06-05", 1, 1],
  ["2026-06-07", 1, 1],
  ["2026-06-09", 1, 1],
  ["2026-06-11", 1, 1],
  ["2026-06-12", 1, 1],
  ["2026-06-18", 1, 1],
  ["2026-06-20", 1, 1],
  ["2026-06-23", 1, 1],
  ["2026-06-26", 1, 1],
  ["2026-06-27", 1, 1],
  ["2026-07-08", 1, 1],
  ["2026-07-13", 2, 19],
  ["2026-07-14", 1, 5],
  ["2026-07-15", 1, 4],
  ["2026-07-30", 1, 1],
  ["2026-08-07", 1, 1],
  ["2026-08-10", 1, 1],
  ["2026-08-25", 1, 1],
  ["2026-09-02", 1, 1],
  ["2026-09-05", 1, 1],
  ["2026-09-13", 1, 1],
  ["2026-09-17", 2, 24],
  ["2026-09-18", 1, 1],
  ["2026-09-19", 1, 3],
  ["2026-09-21", 1, 4],
  ["2026-09-22", 1, 1],
  ["2026-09-23", 1, 2],
  ["2026-09-24", 1, 1],
  ["2026-10-02", 3, 27],
  ["2026-10-06", 1, 11],
  ["2026-10-07", 1, 5],
  ["2026-10-08", 1, 7],
  ["2026-10-09", 1, 8],
  ["2026-10-12", 1, 1],
  ["2026-10-13", 1, 7],
  ["2026-10-14", 1, 5],
  ["2026-10-19", 1, 2],
  ["2026-10-20", 1, 2],
  ["2026-10-21", 1, 7],
  ["2026-10-22", 1, 5],
  ["2026-10-23", 1, 3],
  ["2026-10-24", 1, 1],
  ["2026-10-25", 1, 1],
  ["2026-10-26", 1, 2],
  ["2026-10-27", 1, 12],
  ["2026-10-28", 1, 3],
  ["2026-10-30", 1, 1],
  ["2026-11-02", 1, 12],
  ["2026-11-03", 1, 11],
  ["2026-11-04", 2, 19],
  ["2026-11-05", 4, 52],
  ["2026-11-06", 2, 21],
  ["2026-11-17", 1, 1],
  ["2026-11-19", 1, 3],
  ["2026-11-20", 1, 1],
  ["2026-11-24", 1, 6],
  ["2026-11-26", 1, 1],
  ["2026-11-29", 1, 2],
  ["2026-11-30", 1, 6],
  ["2026-12-02", 1, 6],
  ["2026-12-03", 1, 2],
  ["2026-12-04", 1, 6],
  ["2026-12-07", 1, 2],
]

function parseUtcDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

function toIsoUtc(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function buildSnapshotContributions(
  username = "Shubham-Sah7"
): GitHubContributionPayload {
  const map = new Map<string, { level: ContributionLevel; count: number }>()
  let totalContributions = 0
  for (const [date, level, count] of SNAPSHOT_NONZERO) {
    map.set(date, { level, count })
    totalContributions += count
  }

  const days: ContributionDay[] = []
  const cursor = parseUtcDate(SNAPSHOT_START_DATE)
  const end = parseUtcDate(SNAPSHOT_END_DATE)
  while (cursor <= end) {
    const iso = toIsoUtc(cursor)
    const hit = map.get(iso)
    days.push({
      date: iso,
      level: hit ? hit.level : 0,
      count: hit ? hit.count : 0,
    })
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }

  return {
    username,
    totalContributions,
    days,
    source: "snapshot",
  }
}

export const FALLBACK_GITHUB_CONTRIBUTIONS = buildSnapshotContributions()

/** Parses GitHub's public `/users/<handle>/contributions` HTML fragment into sorted daily records. */
export function parseGitHubContributionsHtml(
  html: string,
  username: string
): GitHubContributionPayload | null {
  const tips = new Map<string, string>()
  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
  let tipMatch: RegExpExecArray | null
  while ((tipMatch = tipRegex.exec(html)) !== null) {
    tips.set(tipMatch[1], tipMatch[2].trim())
  }

  const days: ContributionDay[] = []
  const cellRegex = /<td[^>]*class="ContributionCalendar-day"[^>]*>/g
  let cellMatch: RegExpExecArray | null
  while ((cellMatch = cellRegex.exec(html)) !== null) {
    const tag = cellMatch[0]
    const dateMatch = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)
    const levelMatch = /data-level="([0-4])"/.exec(tag)
    if (!dateMatch || !levelMatch) continue

    const idMatch = /id="([^"]+)"/.exec(tag)
    const level = Number(levelMatch[1]) as ContributionLevel
    const tipText = idMatch ? tips.get(idMatch[1]) ?? "" : ""
    const countMatch = /^(\d+)\s+contribution/.exec(tipText)
    const count = countMatch ? Number(countMatch[1]) : level > 0 ? level : 0

    days.push({ date: dateMatch[1], level, count })
  }

  if (days.length < 300) return null
  days.sort((a, b) => a.date.localeCompare(b.date))

  const totalMatch = /([\d,]+)\s+contributions?\s+in the last year/.exec(html)
  const parsedTotal = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : days.reduce((acc, day) => acc + day.count, 0)

  return {
    username,
    totalContributions: Number.isFinite(parsedTotal) ? parsedTotal : 0,
    days,
    source: "live",
  }
}

/** Converts sorted daily records into Sun-Sat week columns and non-overlapping month header labels. */
export function buildContributionCalendar(days: ContributionDay[]): {
  weeks: (ContributionDay | null)[][]
  monthLabels: MonthLabel[]
} {
  if (days.length === 0) {
    return { weeks: [], monthLabels: [] }
  }

  const weeks: (ContributionDay | null)[][] = []
  const firstDow = parseUtcDate(days[0].date).getUTCDay()
  let currentWeek: (ContributionDay | null)[] = Array.from(
    { length: firstDow },
    () => null
  )

  for (const day of days) {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null)
    weeks.push(currentWeek)
  }

  const monthLabels: MonthLabel[] = []
  let lastMonthKey = ""
  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.find((d): d is ContributionDay => d !== null)
    if (!firstValidDay) return

    const dt = parseUtcDate(firstValidDay.date)
    const monthKey = `${dt.getUTCFullYear()}-${dt.getUTCMonth()}`
    if (monthKey === lastMonthKey) return

    lastMonthKey = monthKey
    // Skip tiny trailing edge month sliver so label never overflows right border
    if (weeks.length - weekIndex <= 2) return

    const label = MONTH_ABBR[dt.getUTCMonth()]
    const prev = monthLabels[monthLabels.length - 1]
    // Avoid label collision when a partial leading month spans <= 2 columns
    if (prev && weekIndex - prev.weekIndex <= 2) {
      if (prev.weekIndex === 0) {
        monthLabels.pop()
      } else {
        return
      }
    }
    monthLabels.push({ label, weekIndex })
  })

  return { weeks, monthLabels }
}

export function formatContributionDate(isoDate: string): string {
  const dt = parseUtcDate(isoDate)
  return `${MONTH_ABBR[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`
}
