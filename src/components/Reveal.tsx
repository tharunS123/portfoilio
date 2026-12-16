"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    // Leave server-rendered and initially visible content readable without JavaScript.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("waiting");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.remove("waiting");
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove("waiting");
    };
  }, []);

  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
