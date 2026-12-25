"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCanvas } from "@/hooks/useCanvas";
import { drawTape, encode, pathFrom, readPalette } from "@/lib/tape";
import listeningPill from "@/assets/projects/aster-pill-listening.webp";
import insertedPill from "@/assets/projects/aster-pill-inserted.webp";

/** The sentence Aster's own screenshots use. */
const SENTENCE = "Let’s move the review to Thursday at 3 PM, not Friday.";
/** Shorter than this is a tap, not a hold. */
const MIN_HOLD = 350;
const QUIET = 0.14;

type State = "idle" | "short" | "listening" | "inserted";

/**
 * How Aster works, in one gesture: hold, speak, let go, and the text is at
 * your cursor. The tape is the voice: it folds into a waveform while the
 * button is held and settles when it is released. No microphone is involved.
 */
export default function AsterDemo() {
  const [state, setState] = useState<State>("idle");
  const listening = useRef(false);
  const startedAt = useRef(0);
  const autoStop = useRef(0);
  const wake = useRef<() => void>(() => {});

  const start = useCallback(() => {
    if (listening.current) return;
    window.clearTimeout(autoStop.current);
    listening.current = true;
    startedAt.current = performance.now();
    setState("listening");
    wake.current();
  }, []);

  const stop = useCallback(() => {
    if (!listening.current) return;
    listening.current = false;
    setState(performance.now() - startedAt.current < MIN_HOLD ? "short" : "inserted");
    wake.current();
  }, []);

  // The browser took the press over, usually to scroll. Nothing was dictated.
  const cancel = useCallback(() => {
    if (!listening.current) return;
    listening.current = false;
    setState("idle");
    wake.current();
  }, []);

  useEffect(() => () => window.clearTimeout(autoStop.current), []);

  const canvas = useCanvas(() => {
    const rows = encode(`${SENTENCE.replace("’", "'")}   `);
    let level = 0;
    let greeting = 0;
    let feed = 0;
    let voice = 0;
    let last = 0;

    return {
      // A single swell when it first comes into view, so the tape reads as sound.
      onEnter() {
        greeting = 1;
      },
      setup(_, invalidate) {
        wake.current = invalidate;
        return () => {
          wake.current = () => {};
        };
      },
      draw({ ctx, width, height, now, still, styles }) {
        const dt = last && now - last < 100 ? now - last : 16;
        last = now;

        // Syllables: two slow beats multiplied, so it never looks like a loop.
        const speech = 0.62 + 0.38 * Math.sin(now / 95) * Math.sin(now / 233);
        const target = listening.current ? (still ? 0.8 : speech) : Math.max(QUIET, greeting * 0.7);
        greeting = greeting > 0.02 ? greeting * Math.exp(-dt / 420) : 0;
        level = still ? target : level + (target - level) * (1 - Math.exp(-dt / 90));
        if (listening.current && !still) {
          feed += dt * 0.09;
          voice += dt * 0.004;
        }

        const strip = Math.min(54, width * 0.13);
        const middle = (height * 0.5 + strip * 0.32) / Math.sin(0.86);
        const reach = height * 0.5 * level;
        const points = Array.from({ length: 361 }, (_, i) => {
          const t = i / 360;
          const x = -strip + t * (width + strip * 2);
          const envelope = Math.exp(-(((t - 0.5) / 0.27) ** 2));
          const folds = Math.sin(x * 0.062 - voice * 3) * (0.62 + 0.38 * Math.sin(x * 0.017 + voice * 5));
          return { x, y: middle + envelope * folds * reach };
        });

        drawTape(ctx, { path: pathFrom(points), rows, width: strip, tilt: 0.86, feed, palette: readPalette(styles) });
        return !still && (listening.current || Math.abs(level - QUIET) > 0.004);
      },
    };
  });

  const isListening = state === "listening";
  return (
    <div className="stage stage-aster flex flex-col">
      <output
        aria-live="polite"
        className="block min-h-[2.5em] px-6 pt-7 font-serif text-[clamp(1.375rem,2.4vw,1.75rem)] leading-[1.22] tracking-[-0.01em] text-balance sm:px-8 sm:pt-8"
      >
        {state === "inserted" ? (
          <>
            {SENTENCE.split(" ").map((word, i) => (
              <span key={i} className="word" style={{ animationDelay: `${i * 28}ms` }}>
                {word}{" "}
              </span>
            ))}
          </>
        ) : (
          <span className="opacity-70">
            {state === "short" ? "Keep holding, the way you would while talking." : "Hold the button. Let go. It’s written."}
          </span>
        )}
      </output>

      <div className="relative">
        <canvas ref={canvas} aria-hidden className="block h-44 w-full sm:h-48" />
        <div aria-hidden className="absolute inset-0 flex items-center justify-center">
          <Image
            src={listeningPill}
            alt=""
            sizes="182px"
            data-on={isListening}
            className="pill absolute h-11 w-auto rounded-full"
          />
          <Image
            src={insertedPill}
            alt=""
            sizes="400px"
            data-on={state === "inserted"}
            className="pill absolute h-auto w-[min(25rem,86%)] rounded-full"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-6 pb-7 sm:px-8 sm:pb-8">
        <button
          type="button"
          className="btn btn-bone touch-manipulation select-none [-webkit-touch-callout:none]"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            start();
          }}
          onPointerUp={stop}
          onPointerCancel={cancel}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key !== " " && e.key !== "Enter") return;
            e.preventDefault();
            if (!e.repeat) start();
          }}
          onKeyUp={(e) => {
            if (e.key !== " " && e.key !== "Enter") return;
            e.preventDefault();
            stop();
          }}
          onBlur={stop}
          onClick={(e) => {
            // Assistive tech clicks without a press; play the hold for them.
            if (e.detail !== 0 || listening.current) return;
            start();
            autoStop.current = window.setTimeout(stop, 1400);
          }}
        >
          <span
            aria-hidden
            className={`size-2 rounded-full transition-colors duration-150 ${isListening ? "bg-[#c4302a]" : "bg-[#0e0d0c]/35"}`}
          />
          {isListening ? "Release to insert" : "Hold to dictate"}
        </button>
        <p className="t-caption opacity-75">A demo. Your microphone stays off.</p>
      </div>
    </div>
  );
}
