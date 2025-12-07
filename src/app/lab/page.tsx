import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";

const buttonBase =
  "inline-flex min-w-[180px] items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-center transition";

const stackGroups = [
  {
    title: "Languages & frameworks",
    items: ["JavaScript", "TypeScript", "Node.js", "React", "Next.js", "NestJS", "Express"],
  },
  {
    title: "Data & services",
    items: ["Supabase", "PostgreSQL", "MongoDB", "Firebase", "Prisma", "KafkaJS", "Socket.io"],
  },
  {
    title: "Tooling & delivery",
    items: ["Docker", "Vercel", "Playwright", "Puppeteer", "UI/UX systems", "Microservices practice"],
  },
];

const systems = [
  {
    title: "Supabase-first delivery",
    detail:
      "Auth, storage, and database migrations live in the repo. Scripts handle seeding, badge QA, and Supabase CLI workflows so onboarding a teammate means cloning and running `npm run dev`.",
  },
  {
    title: "Automation & QA",
    detail:
      "Playwright and Puppeteer suites cover auth, dashboards, and bots; Node CLIs keep regression tests and WhatsApp/Telegram webhooks honest before releases.",
  },
  {
    title: "Desktop & edge experiments",
    detail:
      "Electron and Tauri builds drive experiments like the screen/audio capture POC. They keep me ready for offline-first requirements or when a browser tab isn’t enough.",
  },
  {
    title: "Messaging & bots",
    detail:
      "Telegram bots (Giknew) and WhatsApp dispatchers (automated query bot) lean on concurrency guards, JWT-based auth, and clean data isolation.",
  },
];

const principles = [
  {
    title: "Stay curious, ship daily",
    detail:
      "I learn something new on every project whether that’s a Supabase nuance, a Next.js routing trick, or a Gemini streaming limit and fold it back into the docs.",
  },
  {
    title: "Document while building",
    detail:
      "README files, `/docs` folders, and architecture notes like the Rent Management spec save future me from guesswork and help collaborators catch up quickly.",
  },
  {
    title: "Design through code",
    detail:
      "I prototype in the browser. That keeps typography, spacing, and states grounded in reality and shortens the path from idea to pull request.",
  },
];

export default function LabPage() {
  return (
    <PageShell>
      <section>
        <Reveal className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
            Stack & philosophy
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            The lab is where I sharpen tools and write down how I work.
          </h1>
          <p className="max-w-3xl text-lg text-slate-300">
            I care about building durable systems React interfaces that feel considered, Supabase
            backends with scripts and tests, and automation that catches mistakes before users do.
          </p>
        </Reveal>
      </section>

      <section className="mt-16 space-y-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white">Core stack</h2>
          <p className="text-sm text-slate-400">Stacks pulled straight from active repos.</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {stackGroups.map((group, index) => (
            <Reveal
              key={group.title}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
              delay={index * 70}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-100">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center justify-between">
                    <span>{item}</span>
                    <span className="text-slate-500">-</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24 space-y-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white">Systems in practice</h2>
          <p className="text-sm text-slate-400">
            What powers FoodSport, Giknew, and automation projects behind the scenes.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {systems.map((system, index) => (
            <Reveal
              key={system.title}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
              delay={index * 80}
            >
              <h3 className="text-xl font-semibold text-white">{system.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{system.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24 space-y-8">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold text-white">Working principles</h2>
          <p className="text-sm text-slate-400">
            Inspired by the same mindset captured in my GitHub profile README.
          </p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((principle, index) => (
            <Reveal
              key={principle.title}
              className="floating-card rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
              delay={index * 70}
            >
              <h3 className="text-xl font-semibold text-white">{principle.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{principle.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <Reveal className="rounded-3xl border border-slate-600/60 bg-gradient-to-br from-slate-900/80 via-sky-900/20 to-slate-900/80 p-10" delay={140}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                Collaboration
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                I love pairing with teams that value curiosity.
              </h2>
              <p className="mt-3 text-slate-300">
                Send me a GitHub issue, a Figma board, or a doc full of requirements. I{"'"}ll help
                translate it into stories, architecture, and a release plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/work"
                className={`${buttonBase} border border-white/40 text-white hover:border-white`}
              >
                Review the work
              </Link>
              <a
                href="mailto:aquibsyed83@gmail.com"
                className={`${buttonBase} bg-white text-slate-900 shadow-lg shadow-white/30 hover:-translate-y-0.5`}
              >
                Email me
              </a>
              <Link
                href="https://github.com/hadetan"
                target="_blank"
                rel="noreferrer"
                className={`${buttonBase} border border-white/40 text-white hover:border-white`}
              >
                Message on GitHub
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
