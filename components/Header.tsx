"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

const nav = [
  { href: "/#work", label: "Projects" },
  { href: "/#ai", label: "Skills" },
  { href: "/experience/", label: "Experience" },
  { href: "/research/", label: "Research" },
  { href: "/about/", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0A1220]/95 text-white backdrop-blur-md" style={{ top: "env(safe-area-inset-top, 0px)" }}>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label={`${profile.name}: home`} onClick={() => setOpen(false)}>
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-md border border-white/15 bg-white/[0.04] font-mono text-[12px] font-medium tracking-wider text-accent-onDark">MR</span>
          <span className="text-[15px] font-semibold tracking-tight">{profile.name}</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-md px-3 py-2 text-[14.5px] text-white/80 transition-colors hover:text-white">{n.label}</Link>
          ))}
          <a href={profile.cvHref} className="ml-2 inline-flex rounded-md bg-accent-onDark px-3.5 py-2 text-[14px] font-semibold text-[#0A1220] transition-colors hover:bg-[#8BE3DE]" download>Download CV</a>
        </nav>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-[14px] font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden className="relative block h-3 w-4">
            <span className={`absolute left-0 block h-[2px] w-4 bg-white transition-transform ${open ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-[5px] block h-[2px] w-4 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 block h-[2px] w-4 bg-white transition-transform ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
          </span>
          Menu
        </button>
      </div>
      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/10 bg-[#0A1220] lg:hidden">
          <ul className="container-page grid gap-1 py-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-[16px] text-white/90 hover:bg-white/[0.06]">{n.label}</Link>
              </li>
            ))}
            <li className="pt-2">
              <a href={profile.cvHref} download className="block rounded-md bg-accent-onDark px-3 py-3 text-center text-[16px] font-semibold text-[#0A1220]">Download CV</a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
