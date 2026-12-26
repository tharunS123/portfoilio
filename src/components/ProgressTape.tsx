"use client";

import { useEffect, useRef } from "react";

/**
 * How far down the page you are: a thin tape along the top edge that feeds in
 * from the left as you scroll. The movement is a CSS scroll-driven animation
 * (see `.progress` in globals.css); the script below only stands in for
 * browsers that don't have those yet.
 */
export default function ProgressTape() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tape = ref.current;
    if (!tape || CSS.supports("animation-timeline: scroll()")) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const page = document.documentElement;
      const range = page.scrollHeight - page.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      tape.style.transform = reduced.matches ? "" : `translateX(${(progress - 1) * 100}%)`;
    };

    update();
    // The page's height changes as images load and the window resizes.
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    reduced.addEventListener("change", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <div aria-hidden className="progress">
      <div ref={ref} />
    </div>
  );
}
