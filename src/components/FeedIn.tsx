"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Feeds the strip inside it in from the left the first time it is seen. The
 * wrapper is what gets observed: the strip itself starts off screen.
 */
export default function FeedIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`feed-in ${seen ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
