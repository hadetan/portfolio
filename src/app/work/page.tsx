import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";

const buttonBase =
  "inline-flex min-w-[180px] items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-center transition";

const projects = [
  {
    name: "FoodSport",
    period: "2024 · Next.js 15 / Supabase / Prisma / Tailwind",
    summary:
      "Bilingual fitness-for-good platform with public landing pages, authenticated dashboards, and a dedicated admin portal running inside one repo.",
    details: [
      "App Router surfaces live under `[locale]/**`, while `/admin` ships its own shell, providers, and auth tokens for day-to-day operations.",
      "Supabase-first auth plus Prisma guards (`requireAdmin`, `requireUser`) keep badges, donations, and activities scoped correctly.",
      "A badge & rewards engine (rule defs, validators, evaluators) with QA scripts like `scripts/evaluate-badges.js` to simulate scenarios before shipping.",
      "Docs folder captures user stories, admin flows, API notes, and i18n references so contributors can load context quickly.",
    ],
    links: [
      { label: "Live site", href: "https://foodsport-dev.vercel.app/" },
      { label: "Repository", href: "https://github.com/hadetan/foodsport-dev" },
    ],
  },
  {
    name: "Giknew",
    period: "Telegram Bot · GitHub App · Prisma · PostgreSQL",
    summary:
      "Chat-native assistant that links a Telegram account to GitHub installations and serves PR summaries, failing checks, and AI-powered answers.",
    details: [
      "Commands like `/linkgithub`, `/ask`, `/mode fast|thinking`, and inline queries make repository health accessible without leaving chats.",
      "Per-user data isolation, concurrency guards, and webhook diagnostics (`/isolationdiag`, `/exportmeta`) prevent noisy installs from leaking context.",
      "GitHub App authentication is handled with signed JWTs, short-lived installation tokens, and helper scripts (`scripts/test_jwt.js`).",
      "LongCat/OpenAI backend is abstracted so `/ask` can swap providers without touching the Telegram command handlers.",
    ],
    links: [{ label: "Repository", href: "https://github.com/hadetan/Giknew" }],
  },
  {
    name: "Automated query bot",
    period: "Node.js · Express · MongoDB · Google Sheets API · WhatsApp",
    summary:
      "Server that collects marketing form submissions, stores them in MongoDB, syncs them to Google Sheets, and forwards them to WhatsApp recipients on a schedule.",
    details: [
      "Supports optional signup/login but keeps form collection open; processed rows are tracked via `isProcessed` to avoid duplicates.",
      "Automatically manages sheet headers (S.No., Name, Phone, Email, Course, Message) before appending new entries.",
      "Pushes WhatsApp messages that mirror the sheet layout so operators see the exact data they expect.",
      "Environment-driven configuration for spreadsheet IDs, recipient numbers/groups, and JWT secrets keeps multi-tenant installs clean.",
    ],
    links: [{ label: "Repository", href: "https://github.com/hadetan/automated-query-bot" }],
  },
  {
    name: "Screen & audio capture",
    period: "Electron · FFmpeg · Gemini API · Desktop portals",
    summary:
      "Proof of concept that records the entire screen (plus system audio when available) and pipes the result into Gemini-powered transcription jobs.",
    details: [
      "Cross-platform support: PipeWire portals on Linux, Screen Recording permissions + loopback audio on macOS, and WASAPI capture on Windows.",
      "Saves timestamped `.webm` files into the user’s Videos directory and spawns transcription workers once recording stops.",
      "Configurable chunk sizes, silence handling, and latency instrumentation keep ASR pipelines responsive.",
      "Electron Builder outputs AppImage, dmg, and NSIS installers; signing notes are baked into the docs.",
    ],
    links: [{ label: "Repository", href: "https://github.com/hadetan/POC-ai-system-capture" }],
  },
  {
    name: "Rent management",
    period: "React · Supabase · Tailored dashboards",
    summary:
      "Internal tool for landlords to track properties, tenants, bills, and payments without spreadsheets or brittle notebooks.",
    details: [
      "Supabase schema models properties, tenants, bills, and payments with enums for status, payment modes, and allocation targets.",
      "Dashboard views surface vacant properties, upcoming dues, and bill/payment deltas so owners know where to intervene.",
      "Auth-protected routes and contexts keep tenant history, rent escalation, and deposits available within a single UI.",
      "Architecture docs outline folder structure, services, and required SQL so spin-up is predictable.",
    ],
    links: [{ label: "Repository", href: "https://github.com/hadetan/Rent-management" }],
  },
];

export default function WorkPage() {
  return (
    <PageShell>
      <section>
        <Reveal className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
            Selected work
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Real projects, real constraints.
          </h1>
          <p className="max-w-3xl text-lg text-slate-300">
            I stay embedded from specifying data models to polishing admin panels because full-stack
            empathy produces calmer launches. These are the builds I{"'"}ve put my name on recently.
          </p>
        </Reveal>
      </section>

      <section className="mt-16 space-y-10">
        {projects.map((project, index) => (
          <Reveal
            key={project.name}
            as="article"
            className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-[0_25px_80px_rgba(15,118,255,0.08)]"
            delay={index * 80}
          >
            <div className="flex flex-col gap-2 border-b border-white/5 pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">{project.name}</h2>
                <p className="text-sm text-slate-400">{project.period}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                {project.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <p className="mt-6 text-base text-slate-200">{project.summary}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-300">
              {project.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>

      <section className="mt-20">
        <Reveal className="rounded-3xl border border-slate-600/60 bg-gradient-to-br from-slate-900/80 via-sky-900/20 to-slate-900/80 p-10" delay={120}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                Looking ahead
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                Let{"'"}s talk about your next release.
              </h2>
              <p className="mt-3 text-slate-300">
                If you need someone who can own UI polish, Supabase/Prisma plumbing, and the docs
                that help teams catch up, I{"'"}m ready. Point me at your brief and we{"'"}ll turn it
                into a build plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:aquibsyed83@gmail.com"
                className={`${buttonBase} bg-white text-slate-900 shadow-lg shadow-white/30 hover:-translate-y-0.5`}
              >
                Email me
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
