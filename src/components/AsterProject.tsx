"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawTape, easeInOut, encode, mix, pathFrom, readPalette } from "@/lib/tape";
import listeningPill from "@/assets/projects/aster-pill-listening.webp";
import insertedPill from "@/assets/projects/aster-pill-inserted.webp";
import AsterWindows from "./AsterWindows";
import FeedIn from "./FeedIn";
import Strip from "./Strip";
import { Code } from "./Tag";

/** The sentence Aster's own screenshots use. */
const SENTENCE = "Let’s move the review to Thursday at 3 PM, not Friday.";
/** Shorter than this is a tap, not a hold. */
const MIN_HOLD = 350;
const QUIET = 0.12;

type State = "idle" | "short" | "listening" | "inserted";

/**
 * Aster's name runs into its own waveform. Hold the button and the tape goes
 * live and folds with the voice; let go and the sentence is written. No microphone is used.
 */
export default function AsterProject({ name, children }: { name: string; children: ReactNode }) {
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
    let voice = 0;
    let live = 0; // 0 is bare metal, 1 is signal orange
    let last = 0;
    let enteredAt = 0;

    return {
      // One swell on arrival, so the tape reads as sound before it is touched.
      onEnter() {
        greeting = 1;
        enteredAt = performance.now();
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

        // Two slow beats multiplied, so it never looks like a loop.
        const speech = 0.62 + 0.38 * Math.sin(now / 95) * Math.sin(now / 233);
        const target = listening.current ? (still ? 0.8 : speech) : Math.max(QUIET, greeting * 0.7);
        greeting = greeting > 0.02 ? greeting * Math.exp(-dt / 520) : 0;
        level = still ? target : level + (target - level) * (1 - Math.exp(-dt / 90));
        if (listening.current && !still) voice += dt * 0.004;
        const wanted = listening.current ? 1 : 0;
        live = still ? wanted : live + (wanted - live) * (1 - Math.exp(-dt / 110));

        const strip = parseFloat(styles.fontSize) * 1.1;
        const floor = height / 2 + strip / 2;
        const reach = (height / 2 - strip / 2) * 0.96 * level;
        const folds = clamp(width / 105, 5, 11);
        const points = Array.from({ length: 401 }, (_, i) => {
          const t = i / 400;
          // Flat where it leaves the name, so the two are one strip.
          const envelope = Math.exp(-(((t - 0.52) / 0.25) ** 2)) * clamp(t * 9);
          const wave = Math.sin(t * folds * Math.PI * 2 - voice * 3) * (0.62 + 0.38 * Math.sin(t * 11 + voice * 5));
          return { x: t * (width + strip), y: floor + envelope * wave * reach };
        });
        const path = pathFrom(points);
        const palette = readPalette(styles);
        const arrived = still ? 1 : enteredAt ? clamp((now - enteredAt - 350) / 1000) : 0;

        drawTape(ctx, {
          path,
          rows,
          width: strip,
          upright: true,
          print: false,
          until: path.length * easeInOut(arrived),
          palette: { ...palette, front: mix(palette.front, palette.back, live) },
        });
        const moving = arrived < 1 || listening.current || live > 0.004 || Math.abs(level - QUIET) > 0.004;
        return !still && enteredAt > 0 && moving;
      },
    };
  });

  const isListening = state === "listening";
  return (
    <>
      <div className="shell">
        <div className="run">
          <FeedIn className={isListening ? "live" : ""}>
            <Strip as="h3" size="project" cut={false}>
              {name}
            </Strip>
          </FeedIn>
          <div className="scene">
            <canvas ref={canvas} aria-hidden className="size-project absolute inset-0 size-full" />
            <div aria-hidden className="absolute inset-0 flex items-center justify-center">
              <Image src={listeningPill} alt="" sizes="182px" data-on={isListening} className="pill absolute h-11 w-auto rounded-full" />
              <Image
                src={insertedPill}
                alt=""
                sizes="400px"
                data-on={state === "inserted"}
                className="pill absolute h-auto w-[min(25rem,86%)] rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="tracks gap-y-12">
          <div className="a">{children}</div>
          <div className="b min-w-0">
            <output aria-live="polite" className="t-strong block text-balance min-h-[3.7em] max-w-[36rem] sm:min-h-[2.5em]">
              {state === "inserted" ? (
                SENTENCE.split(" ").map((word, i) => (
                  <span key={i} className="word" style={{ animationDelay: `${i * 28}ms` }}>
                    {word}{" "}
                  </span>
                ))
              ) : (
                <span className="quiet">
                  {state === "short" ? "Keep holding, the way you would while talking." : "Hold the button. Let go. It’s written."}
                </span>
              )}
            </output>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                data-held={isListening}
                className="tag touch-manipulation [-webkit-touch-callout:none]"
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
                <span className="min-w-[8.6rem] text-left">{isListening ? "Release to insert" : "Hold to dictate"}</span>
                <Code label="Dictate" />
              </button>
              <p className="t-small quiet">A demo. Your microphone stays off.</p>
            </div>

            <div className="mt-12">
              <AsterWindows />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
