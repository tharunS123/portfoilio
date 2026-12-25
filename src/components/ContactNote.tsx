"use client";

import { useEffect, useRef, useState } from "react";
import { useCanvas } from "@/hooks/useCanvas";
import { clamp, drawShadow, drawTape, encode, LANES, pathFromTurns, readPalette } from "@/lib/tape";
import { Mail } from "./icons";

const TILT = 0.6;
const RESTING = "Let's talk.";

/**
 * The end of the tape. Type a note and it is punched as you go; the button
 * opens an email with the same note in it. Nothing is sent from this page.
 */
export default function ContactNote({ email }: { email: string }) {
  const [note, setNote] = useState("");
  const text = useRef(RESTING);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    text.current = note || RESTING;
    wake.current();
  }, [note]);

  const ref = useCanvas(() => {
    let shown = "";
    let rows = encode(RESTING);
    let position = 0; // rows punched, eased toward rows.length
    let last = 0;

    return {
      setup(_, invalidate) {
        wake.current = invalidate;
        return () => {
          wake.current = () => {};
        };
      },
      draw({ ctx, width, height, now, still, styles }) {
        const dt = last && now - last < 100 ? now - last : 16;
        last = now;
        if (text.current !== shown) {
          shown = text.current;
          rows = encode(shown);
        }
        position = still ? rows.length : position + (rows.length - position) * (1 - Math.exp(-dt / 110));
        const settled = Math.abs(rows.length - position) < 0.01;
        if (settled) position = rows.length;

        const strip = clamp(width * 0.1, 84, 132);
        const pitch = strip / LANES;
        const floor = (y: number) => y / Math.sin(TILT);
        const path = pathFromTurns(
          [
            { at: 0.2, spread: 0.14, angle: -0.5 },
            { at: 0.5, spread: 0.16, angle: 0.95 },
            { at: 0.8, spread: 0.14, angle: -0.7 },
          ],
          { x: -strip, y: floor(height * 0.72) },
          { x: width + strip, y: floor(height * 0.76) }
        );

        drawShadow(ctx, path, {
          tilt: TILT,
          width: strip,
          colour: styles.getPropertyValue("--tape-shadow"),
        });

        // Short notes sit centred; longer ones keep the newest letter in view.
        const head = Math.min(path.length / 2 + (position * pitch) / 2, path.length * 0.5 + width * 0.36);
        drawTape(ctx, {
          path,
          rows,
          width: strip,
          tilt: TILT,
          repeat: false,
          feed: head - position * pitch,
          palette: readPalette(styles),
        });
        return !settled;
      },
    };
  });

  const href = note.trim()
    ? `mailto:${email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(note.trim())}`
    : `mailto:${email}`;

  return (
    <>
      <canvas ref={ref} aria-hidden className="mt-4 block h-52 w-full sm:h-64" />

      <div className="shell flex flex-col items-center">
        <label htmlFor="note" className="t-caption mt-2 font-medium text-fg-2">
          Type a note and it’s punched into the tape, one letter per row.
        </label>
        <input
          id="note"
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={160}
          autoComplete="off"
          enterKeyHint="done"
          placeholder="Hi Tharun, …"
          className="mt-3 h-12 w-full max-w-[26rem] rounded-full border border-[color-mix(in_srgb,var(--fg)_48%,transparent)] bg-bg px-5 text-center text-[1.0625rem] text-fg placeholder:text-fg-2"
        />
        <a href={href} className="btn btn-primary mt-4">
          <Mail size={18} />
          {note.trim() ? "Email this note" : "Email me"}
        </a>
      </div>
    </>
  );
}
