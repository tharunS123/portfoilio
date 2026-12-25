"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/resume";
import ByteRow from "./ByteRow";

// Named for what each section holds, in page order.
const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "background", label: "Background" },
];

/**
 * The tape reader the page runs under. Its lamps show the current section's
 * initial, in the same tracks as the row of holes that opens that section.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const initial = active === "top" ? profile.shortName[0] : active[0].toUpperCase();

  return (
    <header className="sticky top-0 z-50 bg-bench-deep text-chalk">
      <nav aria-label="Main" className="shell flex h-13 items-center justify-between gap-6">
        <a href="#top" onClick={() => setOpen(false)} className="font-extrabold tracking-[-0.01em] no-underline">
          <span className="sm:hidden">{profile.shortName}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="t-small font-semibold decoration-front decoration-dotted decoration-[0.2em] underline-offset-[0.35em] hover:underline aria-[current]:text-front aria-[current]:underline"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="tag tag-small">
              Contact
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 min-h-11 px-2 font-bold underline decoration-dotted decoration-[0.2em] underline-offset-[0.35em] md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Grows down out of the reader and goes back the same way. */}
      <div
        id="mobile-menu"
        inert={!open || undefined}
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="shell pb-4">
            {[...links, { id: "contact", label: "Contact" }].map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center text-xl font-bold no-underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell pb-1.5">
        <ByteRow char={initial} className="lamps" />
      </div>
    </header>
  );
}
