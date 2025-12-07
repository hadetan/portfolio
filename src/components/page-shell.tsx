export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden bg-[var(--background)] text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-[-10rem] flex justify-center blur-3xl">
        <div className="pulse-glow h-48 w-[42rem] bg-gradient-to-r from-sky-500/30 via-cyan-400/20 to-indigo-500/30" />
      </div>
      <span
        aria-hidden
        className="glow-orbit"
        style={{ top: "-6rem", right: "-4rem" }}
      />
      <span
        aria-hidden
        className="glow-orbit glow-orbit--accent"
        style={{ bottom: "-8rem", left: "-6rem" }}
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-28 lg:pt-16">
        {children}
      </div>
    </div>
  );
}
