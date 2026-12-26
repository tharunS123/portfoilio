"use client";

import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawShadow, drawTape, easeInOut, encode, pathFromTurns, readPalette, type TapePath } from "@/lib/tape";

const TILT = 0.6;
const RUN_IN = 1900;
const LOOP = Math.PI * 2;

/** Curls and bends as fractions of the strip's length; angles in radians. */
const WIDE = [
  { at: 0.05, spread: 0.07, angle: -0.35 },
  { at: 0.21, spread: 0.095, angle: 0.45 - LOOP },
  { at: 0.42, spread: 0.1, angle: 0.5 },
  { at: 0.58, spread: 0.1, angle: -0.75 },
  { at: 0.8, spread: 0.1, angle: LOOP + 0.1 },
  { at: 0.95, spread: 0.06, angle: -0.35 },
];
const NARROW = [
  { at: 0.1, spread: 0.1, angle: 0.4 },
  { at: 0.5, spread: 0.2, angle: -LOOP },
  { at: 0.9, spread: 0.1, angle: -0.4 },
];

/**
 * The strip under the headline, punched with the headline itself. It runs in
 * once on load; after that it only moves when the visitor pulls it. It stays
 * put while the page scrolls: repainting it then is what made scrolling stutter.
 */
export default function HeroTape({ text }: { text: string }) {
  const ref = useCanvas(() => {
    const rows = encode(`${text}   `);
    let path: TapePath | null = null;
    let pathKey = "";
    let startedAt = 0;
    let arrived = false;

    // Pulling: `pulled` is the distance dragged, `speed` what is left of a throw.
    let pulled = 0;
    let speed = 0;
    let dragging = false;
    let lastFrame = 0;

    return {
      setup(canvas, invalidate) {
        let lastX = 0;
        let lastTime = 0;
        const down = (e: PointerEvent) => {
          if (!arrived || e.button !== 0) return;
          canvas.setPointerCapture(e.pointerId);
          dragging = true;
          speed = 0;
          lastX = e.clientX;
          lastTime = e.timeStamp;
        };
        const move = (e: PointerEvent) => {
          if (!dragging) return;
          const dx = e.clientX - lastX;
          const dt = Math.max(1, e.timeStamp - lastTime);
          pulled += dx;
          speed = speed * 0.6 + (dx / dt) * 0.4; // smoothed, px per ms
          lastX = e.clientX;
          lastTime = e.timeStamp;
          invalidate();
        };
        const up = (e: PointerEvent) => {
          if (!dragging) return;
          dragging = false;
          if (e.timeStamp - lastTime > 80) speed = 0; // held still, not thrown
          lastFrame = 0;
          invalidate();
        };
        canvas.addEventListener("pointerdown", down);
        canvas.addEventListener("pointermove", move);
        canvas.addEventListener("pointerup", up);
        canvas.addEventListener("pointercancel", up);
        return () => {
          canvas.removeEventListener("pointerdown", down);
          canvas.removeEventListener("pointermove", move);
          canvas.removeEventListener("pointerup", up);
          canvas.removeEventListener("pointercancel", up);
        };
      },

      draw({ ctx, width, height, now, still, styles }) {
        const wide = width >= 720;
        const strip = wide ? clamp(width * 0.062, 64, 96) : 58;
        const key = `${width}x${height}`;
        if (!path || key !== pathKey) {
          pathKey = key;
          // Heights hang off the width on wide screens, because the curls grow with it.
          const floor = (fromBottom: number) => (height - fromBottom) / Math.sin(TILT);
          const overhang = strip * 0.6;
          path = pathFromTurns(
            wide ? WIDE : NARROW,
            { x: -overhang, y: floor(wide ? width * 0.143 : height * 0.28) },
            { x: width + overhang, y: floor(wide ? width * 0.16 : height * 0.34) }
          );
        }

        startedAt ||= now;
        const progress = still ? 1 : clamp((now - startedAt) / RUN_IN);
        const until = path.length * easeInOut(progress);
        arrived = progress === 1;

        // A throw keeps its release speed and coasts to a stop.
        if (!dragging && !still && Math.abs(speed) > 0.01) {
          const dt = lastFrame ? Math.min(32, now - lastFrame) : 16;
          pulled += speed * dt;
          speed *= Math.exp(-dt / 325);
        }
        lastFrame = now;

        drawShadow(ctx, path, {
          until,
          tilt: TILT,
          width: strip,
          colour: styles.getPropertyValue("--tape-shadow"),
        });

        drawTape(ctx, {
          path,
          rows,
          width: strip,
          tilt: TILT,
          until,
          // While it runs in, the punches travel with the leading end.
          feed: pulled - (path.length - until),
          palette: readPalette(styles),
        });

        return progress < 1 || (!dragging && !still && Math.abs(speed) > 0.01);
      },
    };
  });

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="mt-[-3rem] block h-[17rem] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing md:mt-[-7rem] md:h-[clamp(20rem,34.5vw,58rem)]"
    />
  );
}
