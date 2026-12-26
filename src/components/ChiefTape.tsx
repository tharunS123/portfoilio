"use client";

import { useState } from "react";
import { useCanvas } from "@/hooks/useCanvas";
import { BARE_LANES, clamp, DATA_LANES, drawTape, easeOut, encode, pathFrom, readPalette, withParity } from "@/lib/tape";
import FeedIn from "./FeedIn";
import Strip from "./Strip";

const ARRIVE = 700;
const STAGGER = 80;
const TRAVEL = 850;

/**
 * One coordinator, eight specialists: the name's own tape is slit along its
 * eight tracks, and each track runs to a specialist.
 */
export default function ChiefTape({ name, specialists }: { name: string; specialists: string[] }) {
  const [sent, setSent] = useState(false);

  const ref = useCanvas(() => {
    const rows = withParity(encode("/chief-of-staff "));
    // Track 8 sits at the top of the tape, track 1 at the bottom.
    const tracks = DATA_LANES.map((lane, bit) => ({ lane, bit })).reverse();
    let enteredAt = 0;

    return {
      onEnter() {
        enteredAt = performance.now();
        setSent(true);
      },
      draw({ ctx, width, height, now, still, styles }) {
        const palette = readPalette(styles);
        // Beside the name on wide screens, below it with a stub of its own on narrow ones.
        const joined = window.matchMedia("(min-width: 64rem)").matches;
        const strip = joined ? parseFloat(styles.fontSize) * 1.1 : 74;
        const unit = strip / BARE_LANES;
        const middle = height / 2;
        const split = joined ? 0 : Math.round((width * 0.18) / unit) * unit;
        const run = width - split;
        const t = still ? Infinity : enteredAt ? now - enteredAt : 0;

        if (split > 0) {
          drawTape(ctx, {
            path: pathFrom([
              { x: 0, y: middle },
              { x: split + 1, y: middle },
            ]),
            rows,
            width: strip,
            pose: "flat",
            print: false,
            palette,
            until: (split + 1) * easeOut(clamp(t / ARRIVE)),
          });
        }
        const first = Math.round(split / unit);

        tracks.forEach(({ lane, bit }, i) => {
          const reach = run * easeOut(clamp((t - ARRIVE - i * STAGGER) / TRAVEL));
          if (reach <= 0) return;
          const from = middle + strip / 2 - (lane + 0.5) * unit;
          const to = ((i + 0.5) / tracks.length) * height;
          const y = (x: number) => {
            const u = clamp(x / (run * 0.82));
            return from + (to - from) * u * u * (3 - 2 * u);
          };

          ctx.beginPath();
          for (let x = -1; x <= reach; x += 3) ctx.lineTo(split + x, y(x));
          ctx.lineWidth = unit * 1.04;
          ctx.strokeStyle = `rgb(${palette.front.join(" ")})`;
          ctx.stroke();

          // The brief on its way out: the moving end is live, then goes quiet.
          const left = 1 - reach / run;
          if (left > 0.004) {
            ctx.beginPath();
            for (let x = Math.max(0, reach - 70); x <= reach; x += 3) ctx.lineTo(split + x, y(x));
            ctx.strokeStyle = `rgb(${palette.back.join(" ")} / ${clamp(left * 14)})`;
            ctx.stroke();
          }

          ctx.fillStyle = styles.getPropertyValue("--chassis");
          ctx.beginPath();
          for (let k = 0, x = unit / 2; x < reach - unit / 2; k++, x += unit) {
            const { byte } = rows[(first + k) % rows.length];
            if (!(byte & (1 << bit))) continue;
            ctx.moveTo(split + x + unit * 0.36, y(x));
            ctx.arc(split + x, y(x), unit * 0.36, 0, Math.PI * 2);
          }
          ctx.fill();
        });

        return enteredAt > 0 && t < ARRIVE + STAGGER * tracks.length + TRAVEL;
      },
    };
  });

  return (
    <div className="shell">
      <div className="run !mr-0">
        <FeedIn>
          <Strip as="h3" size="project" cut={false}>
            {name}
          </Strip>
        </FeedIn>
        <div className="scene tall !mr-0 grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[minmax(0,1fr)]" data-sent={sent}>
          {/* Out of flow, or Safari sizes the row from the canvas's own pixels. */}
          <div className="relative">
            <canvas ref={ref} aria-hidden className="size-project absolute inset-0 size-full" />
          </div>
          <ul aria-label="Specialists" className="grid grid-rows-8 pl-3">
            {specialists.map((s, i) => (
              <li
                key={s}
                className="specialist flex items-center font-bold whitespace-nowrap max-sm:text-[0.9375rem]"
                style={{ "--at": `${ARRIVE + i * STAGGER + TRAVEL * 0.45}ms` } as React.CSSProperties}
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
