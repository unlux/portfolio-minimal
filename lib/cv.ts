// The two CVs served at /resume.pdf and /devops.pdf. Names, dates, contact
// details and education come from lib/profile.ts; this file holds only the
// CV prose. **double asterisks** mark bold runs.
//
// Transcribed from the LaTeX sources (cv/*.tex) on 2026-12-12.

import { experience } from "@/lib/profile"

export type CvProject = {
  name: string
  /** Shown after the name in italics */
  stack: string
  /** "Nov 2024 to Jan 2025"; omitted when undated */
  period?: string
  bullets: string[]
}

export type Cv = {
  slug: "resume" | "devops"
  title: string
  /** Bullets per company, in the order of profile.experience */
  experience: Record<(typeof experience)[number]["company"], string[]>
  projects: CvProject[]
  skills: { label: string; items: string }[]
}

export const achievements = [
  "**Passed Microsoft AZ-104 (Azure Administrator Associate)**, Apr 2025; certification now expired.",
  "**1st place at LPU, Hack the Block 2025** (Crewsphere ICP Hub India), Apr 2025, for SoundPrint, with a team of four.",
  "**Core team, Google Developer Student Club, LPU** (2022 to 2024): organised 5 events with 500+ attendees and mentored 20+ peers in web development and Linux.",
]

const transcoding: CvProject = {
  name: "Video transcoding pipeline",
  stack: "AWS SQS, S3, EC2, ECS, Docker, FFmpeg",
  period: "Nov 2024 to Jan 2025",
  bullets: [
    "Event-driven S3 to SQS to FFmpeg pipeline; running jobs on the worker's own EC2 host instead of ECS Fargate cut infrastructure spend by **60%**.",
  ],
}

export const resume: Cv = {
  slug: "resume",
  title: "Full-stack and AI CV",
  experience: {
    Skillion: [
      "Built **Reconexa** end to end: an AI product that reads insurer and NDIS payment emails and marks invoices paid in Cliniko and Xero. Live with two physiotherapy clinics; at one, **10,000+** invoices and **A$1.29M** in payments processed since February 2026.",
      "In production, **98.3%** of remittance invoices across two clinics matched Cliniko on invoice number and amount with no staff correction.",
      "Benchmarked AI models against staff-verified production invoices and moved extraction to one that matched the best model's 97.5% invoice accuracy at about a sixth of the retry cost.",
      "Since automated payment went live, **99.6%** of payments were recorded and confirmed against Cliniko's API; staff approve every invoice, with a full audit trail and **3,000+ automated tests**.",
      "Built the company website on Next.js 16 and Cloudflare Workers with an AI maturity diagnostic, an OpenAI chatbot and **Lara**, a voice agent on ElevenLabs and Twilio that emails call summaries and flags hot leads.",
      "Cut blog page weight from 6.5 MB to 0.2 MB, CMS payloads by 80% and code-quality issues from 206 to 0; built the Strapi CMS behind two company sites with an AI-assisted YouTube pipeline.",
      "Built internal AI tools: an RFP system that reviewed 114 RFPs and produced 7 proposals, a multi-model research pipeline with a self-hosted CRM that Claude drives over MCP, and a Jira retro tool used every sprint.",
    ],
    "The Joy Junction": [
      "Built the brand's e-commerce platform from scratch on MedusaJS 2 and Next.js 15, with custom modules for search, Google sign-in, wishlists, coupons and a content admin.",
      "Integrated Algolia search with automatic product indexing, returning results in **under 200 ms**; moved cache, event bus and workflows to Redis, cutting average API latency by **40%**.",
      "Integrated Razorpay with webhook-driven order expiry and refunds for **99.9%** reliable payment processing; deployed to AWS Lightsail with GitHub Actions.",
    ],
    PrintSaathi: [
      "Designed the move from MongoDB to PostgreSQL with Prisma: a 29-table schema, migrations and data-copy scripts.",
      "Cut API latency by **70%** with Redis caching of hot product data and SQL tuning; built a BullMQ email queue handling **10,000+ tasks a day**.",
      "Built coupon redemption, Algolia search and tiered rate limiting; refactored REST APIs, cutting error rates by **50%** and response times by 30%.",
    ],
  },
  projects: [
    {
      name: "Video review platform (freelance, stealth startup)",
      stack: "Next.js 16, Hono, Socket.IO, HLS",
      bullets: [
        "Built the whole web app for a Frame.io-style review product: resumable chunked uploads, a frame-accurate HLS player with pinned comments, and real-time collaboration over WebSockets.",
      ],
    },
    {
      name: "SoundPrint",
      stack: "React, Rust, Internet Computer, Spotify API",
      period: "Mar to Apr 2025",
      bullets: [
        "Turns a listener's Spotify taste into generative art minted as an NFT; won 1st place at LPU in Hack the Block 2025. I built the on-chain side: Internet Identity login, minting and mainnet deployment.",
      ],
    },
    {
      name: "Mini marketing CRM",
      stack: "Next.js, Gemini, BullMQ, PostgreSQL, Docker",
      period: "May 2025",
      bullets: [
        "Gemini turns plain-English audience descriptions into segment rules and drafts campaign copy; a Dockerised queue worker ingests bulk data and sends campaigns with delivery tracking.",
      ],
    },
    transcoding,
  ],
  skills: [
    { label: "AI and LLMs", items: "OpenAI, Claude, Gemini, ElevenLabs, LangChain, n8n, MCP, OCR (AWS Textract), LLM evaluation" },
    { label: "Languages", items: "TypeScript, JavaScript, Python, SQL, Bash, Rust, Swift" },
    { label: "Frontend", items: "Next.js, React, Tailwind CSS, shadcn/ui, TanStack Query, Astro, Three.js" },
    { label: "Backend and data", items: "Node.js, Bun, Hono, Express, Django, BullMQ, Prisma, Drizzle, PostgreSQL, Redis, MongoDB, Meilisearch" },
    { label: "Cloud and DevOps", items: "AWS, Cloudflare Workers, Docker, Dokploy, GitHub Actions, Vercel, Sentry, NixOS" },
  ],
}

export const devops: Cv = {
  slug: "devops",
  title: "DevOps CV",
  experience: {
    Skillion: [
      "Run production for **Reconexa**, an AI reconciliation product live with two clinics: Docker services on Dokploy and Hetzner, Neon Postgres with auto-suspend, Doppler secrets, and Sentry, PostHog and Uptime Kuma monitoring.",
      "Moved CI off the production host to Blacksmith runners; the product ships behind **3,000+ automated tests** with passkeys, 2FA and a full audit trail.",
      "Deployed company websites to **Cloudflare Workers** with OpenNext and on-demand ISR; cut bot traffic that had used **38% of Worker CPU** and blog page weight from 6.5 MB to 0.2 MB.",
      "Migrated company email from Amazon WorkMail to **Google Workspace** with no lost mail and no downtime, verified with imapsync; set up SPF, DKIM and DMARC across all company domains.",
      "Moved about 700 files across 13 owner accounts into a shared drive with Drive API scripts that kept original file links working; every step logged, resumable and verified.",
      "Self-hosted Twenty CRM on the company server with per-service memory limits; put internal tools behind Cloudflare Access.",
    ],
    "The Joy Junction": [
      "Built and hosted the brand's e-commerce platform (MedusaJS 2, Next.js 15) on AWS Lightsail with PM2, Caddy and GitHub Actions deploys over SSH.",
      "Moved cache, event bus and workflows to Redis, cutting average API latency by **40%**; Algolia search under 200 ms; Razorpay webhooks for 99.9% reliable payments.",
    ],
    PrintSaathi: [
      "Cut API latency by **70%** with Redis caching and SQL tuning; built a BullMQ queue handling **10,000+ tasks a day**; designed the MongoDB to PostgreSQL move with Prisma.",
      "Added tiered rate limiting, a GitHub Actions docs pipeline and a reproducible Nix dev environment; REST refactor cut error rates by 50%.",
    ],
  },
  projects: [
    {
      name: "Self-hosted infrastructure",
      stack: "Oracle Cloud, Tailscale, Dokploy, systemd, SOPS",
      period: "Aug 2026 to now",
      bullets: [
        "Two-machine fleet on a private Tailscale network, managed from one Git repo: rebuild playbooks, SOPS-encrypted secrets, 5-minute health checks with Telegram alerts, and systemd-oomd to stop memory freezes.",
      ],
    },
    {
      name: "NixOS configuration",
      stack: "Nix flakes, Home Manager, disko, Btrfs, sops-nix",
      period: "Feb 2024 to now",
      bullets: [
        "One flake builds my laptop and desktop from scratch, down to disk partitioning, with Btrfs snapshots, GPU switching, DNS ad blocking and CI builds.",
      ],
    },
    { ...transcoding, stack: "AWS SQS, S3, EC2, ECS, ECR, Docker, FFmpeg" },
    {
      name: "Proxmox home server",
      stack: "Proxmox VE, Docker, Cloudflare Tunnel and Access",
      period: "Mar 2024 to Jan 2025",
      bullets: ["Self-hosted 10+ sites and services behind Cloudflare Tunnel and Access, cutting hosting costs by **80%**."],
    },
    {
      name: "EnvSync self-hosting",
      stack: "Kubernetes, Helm, kind, Docker Compose",
      period: "Mar 2026",
      bullets: [
        "Helm chart and Kubernetes bring-up for the full EnvSync stack: setup and migration jobs, RBAC, autoscaling and ingress (42 files, about 2,100 lines; PR closed unmerged).",
      ],
    },
  ],
  skills: [
    { label: "Cloud", items: "AWS (EC2, S3, SQS, ECS, ECR, Lightsail, Route 53, SES), Cloudflare (Workers, R2, Access, Tunnel), Oracle Cloud, Hetzner" },
    { label: "Containers and CI/CD", items: "Docker, Docker Compose, Kubernetes, Helm, Dokploy, GitHub Actions" },
    { label: "Config and secrets", items: "NixOS flakes, Home Manager, systemd, SOPS and age, Doppler" },
    { label: "Observability", items: "Sentry, PostHog, Prometheus, Grafana, Uptime Kuma" },
    { label: "Networking and email", items: "Tailscale, Cloudflare Tunnel, DNS, SPF, DKIM, DMARC, Google Workspace admin" },
    { label: "Languages", items: "Bash, Python, TypeScript, SQL" },
  ],
}
