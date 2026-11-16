"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About Me", href: "/about" },
  { label: "Experience", href: "/about#experience" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50">
      <nav
        aria-label="Main"
        className="rounded-full border border-border bg-card/90 px-6 py-3 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] backdrop-blur"
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="truncate text-sm">
            <span className="font-medium text-foreground">Yoga Dharma</span>
            <span
              aria-hidden="true"
              className="mx-2 hidden text-muted-foreground sm:inline"
            >
              |
            </span>
            <span className="hidden text-muted-foreground sm:inline">
              Bali, Indonesia
            </span>
          </Link>
          <ul className="hidden shrink-0 items-center gap-6 text-sm md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="text-foreground md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mt-2 rounded-2xl border border-border bg-card p-2 shadow-[0_28px_56px_-40px_rgba(0,0,0,0.9)] md:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
