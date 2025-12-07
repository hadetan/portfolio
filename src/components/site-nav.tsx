"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-30 border-b border-white/5 bg-[var(--background)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs uppercase tracking-[0.35em] text-slate-400 sm:px-8 lg:px-12">
        <Link href="/" className="font-mono text-slate-200">
          hadetan
        </Link>
        <div className="flex gap-5 text-[0.78rem] tracking-[0.3em]">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  isActive ? "text-white" : "hover:text-slate-200"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
