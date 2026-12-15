"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Close, Menu } from "./icons";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(({ href }) => document.querySelector(href));
    function update() {
      let current = "";
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = links[index].href;
        }
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = "#contact";
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      aria-label="Main"
      className="site-nav"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell flex h-full items-center justify-between">
        <a href="#hero" aria-label="Tharun, back to top" className="brand" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 44 32" width="42" height="32" aria-hidden="true" fill="currentColor">
            <path d="M4 2H28L24 9H17L17 30H10V9H0Z M21 13L28 2V15L36 2H44L34 17L43 30H34L28 20V30H21Z" />
          </svg>
          Tharun
        </a>
        <button
          ref={toggle}
          type="button"
          className="grid size-11 cursor-pointer place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <Close size={23} /> : <Menu size={23} />}
        </button>
        <div id="navigation" className={`nav-links ${open ? "flex" : "hidden"} md:flex`}>
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
              {href === "#contact" && <ArrowUpRight size={16} />}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
