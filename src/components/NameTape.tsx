"use client";

import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawTape, easeOut, encode, pathFrom, readPalette } from "@/lib/tape";

const STRIP = 52;
/** Blank leader, so the first letter lines up with the card's text. */
const LEADER = 32;

/** A short strip punched with a project's name, fed in from the card's edge. */
export default function NameTape({ name, delay = 0 }: { name: string; delay?: number }) {
  const ref = useCanvas(() => {
    const rows = encode(name);
    let enteredAt = 0;
    return {
      onEnter() {
        enteredAt = performance.now() + delay;
      },
      draw({ ctx, width, now, still, styles }) {
        const pitch = STRIP / 11.4;
        const length = Math.min(width, LEADER + pitch * (rows.length + 2));
        const progress = still ? 1 : enteredAt ? clamp((now - enteredAt) / 700) : 0;
        // The strip slides out whole, so its leading end is the end of the name.
        const out = length * easeOut(progress);
        ctx.translate(out - length, 0);
        drawTape(ctx, {
          path: pathFrom([
            { x: 0, y: STRIP / 2 },
            { x: length, y: STRIP / 2 },
          ]),
          rows,
          width: STRIP,
          pose: "flat",
          repeat: false,
          feed: LEADER,
          palette: readPalette(styles),
        });
        return enteredAt > 0 && progress < 1;
      },
    };
  });
  return <canvas ref={ref} aria-hidden className="tape-blue mb-6 block h-13 w-full" />;
}
