import { github } from "@/lib/profile"

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

export type Contributions = {
  /** Calendar weeks, Sunday first; the first week may be partial */
  weeks: ContributionDay[][]
  total: number
  /** True when every day in the range has at least one contribution */
  everyDay: boolean
}

const DAY = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*\bid="([^"]+)"[^>]*\bdata-level="([0-4])"[^>]*>/g
const TIP = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g

/**
 * Reads GitHub's public contribution calendar. It counts private contributions
 * when the profile allows it, needs no token, and is refreshed daily. Returns
 * null on any failure so the page renders without the strip.
 */
export async function getContributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${github.username}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      next: { revalidate: 86_400 },
    })
    if (!res.ok) return null
    return parseContributions(await res.text())
  } catch {
    return null
  }
}

export function parseContributions(html: string): Contributions | null {
  const counts = new Map<string, number>()
  for (const [, id, text] of html.matchAll(TIP)) {
    const n = text.match(/^([\d,]+) contributions?/)
    counts.set(id, n ? Number(n[1].replace(/,/g, "")) : 0)
  }

  const days: ContributionDay[] = []
  for (const [, date, id, level] of html.matchAll(DAY)) {
    days.push({ date, count: counts.get(id) ?? 0, level: Number(level) as ContributionDay["level"] })
  }
  if (days.length < 300) return null

  days.sort((a, b) => a.date.localeCompare(b.date))
  const weeks: ContributionDay[][] = []
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay()
    if (weeks.length === 0 || weekday === 0) weeks.push([])
    weeks[weeks.length - 1].push(day)
  }

  return {
    weeks,
    total: days.reduce((sum, d) => sum + d.count, 0),
    // Today may have no contributions yet, so it doesn't count against the streak
    everyDay: days.slice(0, -1).every((d) => d.count > 0),
  }
}
