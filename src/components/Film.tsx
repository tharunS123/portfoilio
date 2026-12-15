"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Fill each source only after the matching still and motion have been approved.
type FilmSource = { poster: string; video?: string };
const films: Record<"hero" | "aster" | "closing", FilmSource> = {
  hero: { poster: "/contours.webp" },
  aster: { poster: "/waveform.webp" },
  closing: { poster: "/closing.webp" },
};

export default function Film({ slot }: { slot: keyof typeof films }) {
  const { poster, video } = films[slot];
  const player = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const hero = slot === "hero";

  useEffect(() => {
    const element = player.current;
    if (!video || !element) return;
    const desktop = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let visible = false;

    function syncPlayback() {
      if (!element || !video) return;
      if (!visible || !desktop.matches || document.hidden || paused) {
        element.pause();
        if (!desktop.matches && element.hasAttribute("src")) {
          element.removeAttribute("src");
          element.load();
        }
        return;
      }
      if (!element.hasAttribute("src")) element.src = video;
      // The static poster stays visible if autoplay is denied.
      element.play().catch(() => setPlaying(false));
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(element);
    desktop.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      element.pause();
    };
  }, [video, paused]);

  return (
    <div className={`film film-${slot}`}>
      <Image
        src={poster}
        alt=""
        fill
        sizes={slot === "aster" ? "(min-width: 1024px) 45vw, 100vw" : "100vw"}
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero ? "high" : "auto"}
      />
      {video && (
        <video
          ref={player}
          muted
          playsInline
          loop={hero}
          preload="none"
          aria-hidden="true"
          className={playing ? "opacity-100" : "opacity-0"}
          onPlaying={() => setPlaying(true)}
          onEmptied={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
      )}
      {hero && playing && (
        <button className="film-control label cursor-pointer" onClick={() => setPaused(!paused)}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      )}
    </div>
  );
}
