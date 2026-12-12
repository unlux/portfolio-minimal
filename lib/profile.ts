// Single source for who Lakshay is: the homepage, llms.txt, the markdown
// versions of pages, JSON-LD and (later) both CVs read from here and from
// lib/projects.ts. Change a fact once, here.
//
// Public site rules (docs/redesign.md, PRODUCT.md):
// - no job-seeking signal anywhere, including llms.txt;
// - company websites never headline and are never named by URL.

export type Link = { label: string; href: string }

export type Role = {
  company: string
  title: string
  type: "Full-time" | "Part-time" | "Internship"
  /** "YYYY-MM"; end omitted while current */
  start: string
  end?: string
  /** Short qualifier shown after the title on the homepage, if any */
  note?: string
  /** CV bullets */
  bullets: string[]
}

export type Education = {
  school: string
  shortName: string
  degree: string
  start: string
  end: string
  note?: string
}

export const profile = {
  name: "Lakshay Choudhary",
  handle: "unlux",
  email: "contact@unlux.dev",
  title: "Full-stack engineer",
  employer: "Skillion",
  thesis: "I build AI products end to end, and I measure whether they work.",
  role: "Full-stack engineer at Skillion. Mostly TypeScript and Next.js, with Python where it fits.",
  /** One line for search engines and link previews */
  description:
    "Lakshay Choudhary is a full-stack engineer who builds AI products end to end and measures whether they work.",
  closing: "Questions about any of this work, or anything else:",
  links: {
    github: { label: "GitHub", href: "https://github.com/unlux" },
    linkedin: { label: "LinkedIn", href: "https://dub.sh/lux-linkedin" },
    x: { label: "X", href: "https://x.com/whyunlux" },
  },
  cvs: {
    main: { label: "CV (PDF)", href: "/resume.pdf" },
    devops: { label: "DevOps CV (PDF)", href: "/devops.pdf" },
  },
  knowsAbout: [
    "AI products",
    "LLM applications",
    "Full-stack development",
    "Next.js",
    "TypeScript",
    "Cloud infrastructure",
  ],
} as const

/** When the ledger's figures were last checked */
export const figuresAsOf = { iso: "2026-12", label: "December 2026" }

export const github = {
  username: "unlux",
  /**
   * Share of last-12-month contributions in private repositories. GitHub's
   * public calendar can't tell private from public, so this is checked by hand
   * (GitHub GraphQL restrictedContributionsCount / total) and dated.
   */
  privateShare: 0.93,
  privateShareAsOf: "2026-12-12",
  /**
   * Last figures checked by hand, shown when the live calendar can't be read
   * so the ledger keeps its closing total. Update with privateShare.
   */
  lastVerified: { total: 9482, everyDay: true, asOf: "2026-12-12" },
}

export const experience: Role[] = [
  {
    company: "Skillion",
    title: "Full-stack developer",
    type: "Full-time",
    start: "2025-10",
    bullets: [
      "Built Reconexa end to end: an AI product that reads insurer payment emails and marks invoices paid in Cliniko and Xero, live with two physiotherapy clinics. At one clinic, 10,000+ invoices and A$1.29M in payments processed since February 2026.",
      "In production, 98.3% of remittance invoices across two clinics matched Cliniko on invoice number and amount with no staff correction.",
      "Built internal AI tools: an RFP proposal system, a multi-model research pipeline with a CRM Claude can drive, and a Jira retro tool used every sprint.",
      "Built the company's website on Next.js 16 and Cloudflare Workers, with an AI diagnostic, a chatbot and Lara, a voice agent on ElevenLabs and Twilio.",
    ],
  },
  {
    company: "The Joy Junction",
    title: "Full-stack developer",
    type: "Part-time",
    start: "2025-05",
    end: "2025-12",
    note: "part‑time",
    bullets: [
      "Built the brand's e-commerce platform from scratch on MedusaJS 2 and Next.js 15.",
      "Algolia search under 200 ms; Redis caching, event bus and workflows cut average API latency by 40%.",
      "Razorpay with webhook-driven order expiry and refunds, Google sign-in, and GitHub Actions deploys to AWS Lightsail.",
    ],
  },
  {
    company: "PrintSaathi",
    title: "Backend intern",
    type: "Internship",
    start: "2025-02",
    end: "2025-04",
    bullets: [
      "Designed the move from MongoDB to PostgreSQL with Prisma: a 29-table schema, migrations and data-copy scripts.",
      "Cut API latency by 70% with Redis caching and SQL tuning.",
      "Built a BullMQ queue handling 10,000+ tasks and emails a day, plus coupon redemption and Algolia search.",
      "Refactored REST APIs, cutting error rates by 50%.",
    ],
  },
]

export const education: Education = {
  school: "Lovely Professional University",
  shortName: "LPU",
  degree: "B.Tech CSE",
  start: "2022",
  end: "2026",
  note: "1st place at Hack the Block 2025",
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const monthYear = (ym: string) => {
  const [y, m] = ym.split("-")
  return { month: MONTHS[Number(m) - 1], year: y }
}

/** "Oct 2025 to now", "May to Dec 2025", "Feb to Apr 2025" */
export function formatPeriod(start: string, end?: string) {
  const s = monthYear(start)
  if (!end) return `${s.month} ${s.year} to now`
  const e = monthYear(end)
  return s.year === e.year
    ? `${s.month} to ${e.month} ${e.year}`
    : `${s.month} ${s.year} to ${e.month} ${e.year}`
}
