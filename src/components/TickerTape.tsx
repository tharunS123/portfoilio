"use client";

import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawTape, easeInOut, encode, pathFrom, readPalette, type RGB, type Vec } from "@/lib/tape";

/** Decorative: the shape of a chart, not data. Fractions of the canvas height. */
const LINE = [0.84, 0.66, 0.76, 0.52, 0.64, 0.4, 0.5, 0.24, 0.34, 0.1];
const UP: RGB = [52, 199, 123];
const TILT = 0.9;

/** Turns corners into short bends, so the paper folds instead of snapping. */
function soften(corners: Vec[], radius: number): Vec[] {
  const out: Vec[] = [corners[0]];
  for (let i = 1; i < corners.length - 1; i++) {
    const [a, b, c] = [corners[i - 1], corners[i], corners[i + 1]];
    const toward = (p: Vec) => {
      const d = Math.hypot(p.x - b.x, p.y - b.y);
      const k = Math.min(0.45, radius / d);
      return { x: b.x + (p.x - b.x) * k, y: b.y + (p.y - b.y) * k };
    };
    const p = toward(a);
    const q = toward(c);
    for (let t = 0; t <= 1; t += 0.1) {
      const u = 1 - t;
      out.push({ x: u * u * p.x + 2 * u * t * b.x + t * t * q.x, y: u * u * p.y + 2 * u * t * b.y + t * t * q.y });
    }
  }
  out.push(corners[corners.length - 1]);
  return out;
}

/** Ticker tape folded into a price line: green on the way up. */
export default function TickerTape({ text }: { text: string }) {
  const ref = useCanvas(() => {
    const rows = encode(`${text}   `);
    let enteredAt = 0;

    return {
      scroll: true,
      onEnter() {
        enteredAt = performance.now();
      },
      draw({ ctx, width, height, now, still, styles }) {
        const strip = clamp(width * 0.085, 34, 50);
        const rise = strip * Math.cos(TILT);
        const corners = LINE.map((v, i) => ({
          x: -strip + (i / (LINE.length - 1)) * (width + strip * 2),
          y: (rise + v * (height - rise)) / Math.sin(TILT),
        }));
        const path = pathFrom(soften(corners, 16));
        const progress = still ? 1 : enteredAt ? clamp((now - enteredAt) / 1500) : 0;
        const until = path.length * easeInOut(progress);

        const palette = readPalette(styles);
        drawTape(ctx, {
          path,
          rows,
          width: strip,
          tilt: TILT,
          until,
          feed: (still ? 0 : window.scrollY * 0.25) - (path.length - until),
          palette,
          tint: (slope) => (slope < 0 ? UP : palette.front),
        });
        return enteredAt > 0 && progress < 1;
      },
    };
  });

  return (
    <div className="relative min-h-72 w-full grow">
      <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />
    </div>
  );
}
