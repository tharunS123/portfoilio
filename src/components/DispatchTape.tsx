"use client";

import { useState } from "react";
import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawTape, easeOut, encode, LANES, pathFrom, readPalette, DATA_LANES, withParity } from "@/lib/tape";

const ARRIVE = 380;
const STAGGER = 80;
const TRAVEL = 800;

/**
 * One coordinator, eight specialists. Punched tape has eight data tracks, so
 * the brief comes in on one strip and each track peels off to a specialist.
 */
export default function DispatchTape({ specialists, text }: { specialists: string[]; text: string }) {
  const [sent, setSent] = useState(false);

  const ref = useCanvas(() => {
    const rows = withParity(encode(`${text} `));
    // Track 8 sits at the top of the tape, track 1 at the bottom.
    const tracks = DATA_LANES.map((lane, bit) => ({ lane, bit })).reverse();
    let enteredAt = 0;

    return {
      scroll: true,
      onEnter() {
        enteredAt = performance.now();
        setSent(true);
      },
      draw({ ctx, width, height, now, still, styles }) {
        const palette = readPalette(styles);
        const strip = clamp(width * 0.17, 58, 92);
        const unit = strip / LANES;
        const middle = height / 2;
        const split = width * 0.2;
        const run = width - split;
        const t = still ? Infinity : enteredAt ? now - enteredAt : 0;
        const feed = still ? 0 : window.scrollY * 0.25;

        // Only whole rows are drawn, so run past both ends and clip to the split.
        const lead = 2;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, split, height);
        ctx.clip();
        const trunk = pathFrom([
          { x: -lead * unit, y: middle },
          { x: split + 2 * unit, y: middle },
        ]);
        drawTape(ctx, {
          path: trunk,
          rows,
          width: strip,
          pose: "flat",
          print: false,
          palette,
          feed,
          until: trunk.length * easeOut(clamp(t / ARRIVE)),
        });
        ctx.restore();

        // Carry on with the rows the main strip was showing at the split.
        const phase = (((feed - split) % unit) + unit) % unit;
        const first = Math.round((split + phase - feed) / unit) + lead;

        tracks.forEach(({ lane, bit }, i) => {
          const reach = run * easeOut(clamp((t - ARRIVE * 0.7 - i * STAGGER) / TRAVEL));
          if (reach <= 0) return;
          const from = middle + strip / 2 - lane * unit;
          const to = ((i + 0.5) / tracks.length) * height;
          const y = (x: number) => {
            const u = clamp(x / (run * 0.78));
            return from + (to - from) * u * u * (3 - 2 * u);
          };

          ctx.beginPath();
          for (let x = -1; x <= reach; x += 3) ctx.lineTo(split + x, y(x));
          ctx.lineWidth = unit * 1.06;
          ctx.strokeStyle = `rgb(${palette.front.join(" ")})`;
          ctx.stroke();

          ctx.fillStyle = styles.getPropertyValue("--stage");
          ctx.beginPath();
          for (let k = 0, x = phase + unit / 2; x < reach - unit / 2; k++, x += unit) {
            const { byte } = rows[(((first + k) % rows.length) + rows.length) % rows.length];
            if (!(byte & (1 << bit))) continue;
            ctx.moveTo(split + x + unit * 0.34, y(x));
            ctx.arc(split + x, y(x), unit * 0.34, 0, Math.PI * 2);
          }
          ctx.fill();
        });

        return t < ARRIVE + STAGGER * tracks.length + TRAVEL;
      },
    };
  });

  return (
    <div className="grid h-72 grid-cols-[minmax(0,1fr)_auto] py-6 pr-6 sm:pr-8" data-sent={sent}>
      <canvas ref={ref} aria-hidden className="block size-full" />
      <ul aria-label="Specialists" className="grid grid-rows-8 pl-3">
        {specialists.map((name, i) => (
          <li
            key={name}
            className="specialist flex items-center gap-2 text-[0.8125rem] font-medium whitespace-nowrap"
            style={{ "--at": `${ARRIVE + i * STAGGER + TRAVEL * 0.45}ms` } as React.CSSProperties}
          >
            {name}
            <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="tick text-[#7ee2b8]">
              <path d="M5 13l4.5 4.5L19 7" pathLength="1" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
