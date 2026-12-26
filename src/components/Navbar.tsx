"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/resume";
import { Close, Menu } from "./icons";

// Named for what each section holds, in page order.
const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "background", label: "Background" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Wayfinding: highlight the section that fills the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`material fixed inset-x-0 top-0 z-50 ${scrolled || open ? "scroll-edge" : ""}`}
    >
      <span aria-hidden className="page-progress" />
      <nav aria-label="Main" className="shell flex h-12 items-center justify-between">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="text-[0.9375rem] font-semibold tracking-[-0.016em] text-fg no-underline active:opacity-60"
        >
          <span className="sm:hidden">{profile.shortName}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`t-caption no-underline transition-colors hover:text-fg active:opacity-60 ${
                  active === id ? "text-fg" : "text-fg-2"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="btn btn-primary btn-sm"
            >
              Contact
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 flex size-11 items-center justify-center text-fg active:opacity-60 md:hidden"
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>

      {/* Mobile sheet: grows down from the bar that opened it and leaves the
          same way, so enter and exit share one path. */}
      <div
        id="mobile-menu"
        inert={!open || undefined}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="shell pt-2 pb-6">
            {[...links, { id: "contact", label: "Contact" }].map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center border-b border-line text-[1.0625rem] font-medium text-fg no-underline active:opacity-60"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
