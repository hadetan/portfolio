import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";

const buttonBase =
  "inline-flex min-w-[180px] items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-center transition";

const heroHighlights = [
  {
    label: "Primary stack",
    value: "React / Next.js / Vite / TypeScript",
    detail: "Interfaces that explain themselves, not experiments for the sake of it.",
  },
  {
    label: "Backend comfort zone",
    value: "Supabase / Prisma / PostgreSQL / MongoDB",
    detail: "Auth, data modeling, and scripts land alongside the UI.",
  },
  {
    label: "Automation habit",
    value: "Playwright / Puppeteer / Node CLI",
    detail: "Regressions and boring chores get codified early.",
  },
];

const nowItems = [
  {
    title: "FoodSport",
    description:
      "Next.js 15 experience where localized public flows live next to a robust admin portal. Supabase auth, Prisma guards, badge engines, and docs keep the whole surface accountable.",
    links: [
      { label: "Live site", href: "https://foodsport-dev.vercel.app/" },
      { label: "Docs", href: "https://github.com/hadetan/foodsport-dev/tree/main/docs" },
    ],
  },
  {
    title: "Giknew",
    description:
      "Telegram + GitHub App bridge that summarizes PRs, answers `/ask` questions, and respects per-user isolation. Prisma, Postgres, concurrency guards, and inline query UX make it feel instant.",
    links: [{ label: "Repository", href: "https://github.com/hadetan/Giknew" }],
  },
];

const valueProps = [
  {
    title: "Product-minded frontend",
    detail:
      "Hero copy, densified dashboards, and admin tools that reflect the actual job to be done built in React 19, Next.js App Router, Tailwind v4, and occasionally Vite for fast spikes.",
  },
  {
    title: "Proven Supabase flows",
    detail:
      "From FoodSport to internal tools, Supabase auth and storage pair with Prisma helpers (`requireAdmin`, badge evaluators, docs-backed scripts) so every route inherits the right guardrails.",
  },
  {
    title: "Full-stack empathy",
    detail:
      "MongoDB for document-heavy data, PostgreSQL when relationships matter, and Node services that integrate Google Sheets, WhatsApp, or webhooks without duct tape.",
  },
];

const experiments = [
  {
    title: "Screen & audio capture (Electron)",
    description:
      "Cross-platform recorder that saves `.webm` files and triggers Gemini-powered transcripts via FFmpeg. Built to test how far Electron and the desktop portals can be pushed without native tooling.",
    link: { href: "https://github.com/hadetan/POC-ai-system-capture", label: "Proof of concept" },
  },
  {
    title: "Automated query bot",
    description:
      "Node/Express service that catches form submissions, stores them in MongoDB, forwards them to Google Sheets, and relays them to WhatsApp groups on a schedule. Keeps teams out of spreadsheets.",
    link: { href: "https://github.com/hadetan/automated-query-bot", label: "Repository" },
  },
  {
    title: "Toolchain practice",
    description:
      "R&D with Tauri, Playwright, Puppeteer, KafkaJS, and Socket.io to keep desktop shells, automation suites, and event-driven services sharp when client work calls for them.",
  },
];

export default function Home() {
  return (
    <PageShell>
      <header className="space-y-10">
        <Reveal className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
            Full stack web developer
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            I{"'"}m Syed Aquib Ali
          </h1>
          <p className="text-lg text-slate-300">
            Whether it{"'"}s designing tenant dashboards, wiring Telegram bots to GitHub. I stay close to the code and document the decisions so
            teams can move faster.
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              className={`${buttonBase} bg-white text-slate-900 shadow-lg shadow-sky-500/20 hover:-translate-y-0.5`}
              href="/work"
            >
              See the work
            </Link>
            <Link
              className={`${buttonBase} border border-slate-600 text-slate-200 hover:border-sky-400 hover:text-white`}
              href="https://github.com/hadetan"
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {heroHighlights.map((item, index) => (
            <Reveal
              key={item.label}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl shadow-slate-900/30"
              delay={index * 80}
            >
              <p className="text-[0.8rem] uppercase tracking-[0.3em] text-slate-500">
                {item.label}
              </p>
              <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </header>

      <section className="mt-20 space-y-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white">Now shipping</h2>
          <p className="text-sm text-slate-400">Hands-on work that is active this year.</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {nowItems.map((item, index) => (
            <Reveal
              key={item.title}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
              delay={index * 90}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Focus</span>
              </div>
              <p className="mt-3 text-sm text-slate-300">{item.description}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                {item.links.map((link) => (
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
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24 space-y-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white">Where I add the most value</h2>
          <Link href="/work" className="text-sm font-medium text-sky-300 hover:text-white">
            Dive into project breakdowns
          </Link>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {valueProps.map((prop, index) => (
            <Reveal
              key={prop.title}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
              delay={index * 60}
            >
              <h3 className="text-xl font-semibold text-white">{prop.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{prop.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24 space-y-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white">Playground & experiments</h2>
          <p className="text-sm text-slate-400">
            Keeping desktop, automation, and messaging muscles sharp.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {experiments.map((exp, index) => (
            <Reveal
              key={exp.title}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
              delay={index * 70}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Lab note</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{exp.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{exp.description}</p>
              {exp.link ? (
                <Link
                  href={exp.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex text-sm font-medium text-sky-300 hover:text-white"
                >
                  {exp.link.label}
                </Link>
              ) : null}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <Reveal className="rounded-3xl border border-slate-600/60 bg-gradient-to-br from-slate-900/80 via-sky-900/20 to-slate-900/80 p-10" delay={100}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                Next steps
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Let{"'"}s build something calm.</h2>
              <p className="mt-3 text-slate-300">
                I{"'"}m open to React/Next.js products, Supabase-heavy backends, or automation
                projects that need a thoughtful owner. Read the case studies or ping me on GitHub if
                the work resonates.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/lab"
                className={`${buttonBase} border border-white/40 text-white hover:border-white`}
              >
                Explore the lab
              </Link>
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
