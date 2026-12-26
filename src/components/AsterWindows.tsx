"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import meetings from "@/assets/projects/aster-meetings.webp";
import notes from "@/assets/projects/aster-notes.webp";
import insights from "@/assets/projects/aster-insights.webp";
import style from "@/assets/projects/aster-style.webp";

const windows: { id: string; label: string; src: StaticImageData; alt: string }[] = [
  {
    id: "meetings",
    label: "Meetings",
    src: meetings,
    alt: "Aster’s meeting notes: decisions, action items and open questions generated on the Mac, each linked to its source lines.",
  },
  {
    id: "notes",
    label: "Notes",
    src: notes,
    alt: "Aster’s Notes window, with a dictated note open in the editor.",
  },
  {
    id: "insights",
    label: "Insights",
    src: insights,
    alt: "Aster’s Insights window: words per day as a bar chart, speaking rate and top apps.",
  },
  {
    id: "style",
    label: "Style",
    src: style,
    alt: "Aster’s Style window, choosing how formal dictated email should read.",
  },
];

/** Real windows from the app, one at a time. */
export default function AsterWindows() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = windows.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className="shot relative aspect-[2080/1360] bg-black">
        {windows.map((w, i) => (
          <div
            key={w.id}
            role="tabpanel"
            id={`aster-${w.id}`}
            aria-labelledby={`aster-tab-${w.id}`}
            inert={i !== active || undefined}
            data-on={i === active}
            className="window absolute inset-0"
          >
            <Image
              src={w.src}
              alt={w.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="Aster windows"
        onKeyDown={onKeyDown}
        className="relative mt-4 grid grid-cols-4 rounded-full bg-[color-mix(in_srgb,var(--fg)_5%,transparent)] p-1"
      >
        <span
          aria-hidden
          className="segment absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-full bg-card shadow-[0_1px_3px_rgb(0_0_0/0.16)] dark:bg-[#48484a]"
          style={{ transform: `translateX(${active * 100}%)` }}
        />
        {windows.map((w, i) => (
          <button
            key={w.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`aster-tab-${w.id}`}
            aria-selected={i === active}
            aria-controls={`aster-${w.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`t-caption relative min-h-9 cursor-pointer rounded-full font-medium transition-colors duration-200 ${
              i === active ? "text-fg" : "text-fg-2 hover:text-fg"
            }`}
          >
            {w.label}
          </button>
        ))}
      </div>
    </div>
  );
}
