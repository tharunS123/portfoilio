"use client";

import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawTape, easeInOut, encode, pathFrom, readPalette, type Vec } from "@/lib/tape";
import FeedIn from "./FeedIn";
import Strip from "./Strip";

/** Decorative: the shape of a chart, not data. 0 is the bottom, 1 the top. */
const LINE = [0.42, 0.42, 0.62, 0.3, 0.58, 0.46, 0.78, 0.6, 0.9, 0.7, 1];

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

/** The name's tape folds into a price line, showing its reverse on the way down. */
export default function SignalistTape({ name, text }: { name: string; text: string }) {
  const ref = useCanvas(() => {
    const rows = encode(`${text}   `);
    let enteredAt = 0;

    return {
      onEnter() {
        enteredAt = performance.now();
      },
      draw({ ctx, width, height, now, still, styles }) {
        const strip = parseFloat(styles.fontSize) * 1.1;
        const joined = window.matchMedia("(min-width: 64rem)").matches;
        const room = height - strip;
        // The first two points sit level with the name when it is alongside.
        const level = (i: number) => (joined && i < 2 ? 0.5 : LINE[i]);
        const corners = LINE.map((_, i) => ({
          x: (i / (LINE.length - 1)) * (width + strip),
          y: strip + room * (1 - level(i)),
        }));
        const path = pathFrom(soften(corners, 18));
        const progress = still ? 1 : enteredAt ? clamp((now - enteredAt - 350) / 1500) : 0;

        drawTape(ctx, {
          path,
          rows,
          width: strip,
          upright: true,
          print: false,
          until: path.length * easeInOut(progress),
          turned: (slope) => slope > 0.02,
          palette: readPalette(styles),
        });
        return enteredAt > 0 && progress < 1;
      },
    };
  });

  return (
    <div className="shell">
      <div className="run">
        <FeedIn>
          <Strip as="h3" size="project" torn={false}>
            {name}
          </Strip>
        </FeedIn>
        <div className="scene">
          <canvas ref={ref} aria-hidden className="size-project absolute inset-0 size-full" />
        </div>
      </div>
    </div>
  );
}
