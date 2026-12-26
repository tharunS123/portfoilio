import type { AnchorHTMLAttributes } from "react";

const ROWS = 9;
const FEED_ROW = 5; // from the top: tracks 8 to 4, the feed hole, tracks 3 to 1
const COLUMNS = 9;

/** Dots as zero-length strokes with round caps: one element, however many. */
const dots = (points: [number, number][]) => points.map(([x, y]) => `M${x * 10 + 5} ${y * 10 + 5}h0`).join("");

/** A label's own ASCII, with every hole punched on a second layer above it. */
export function Code({ label }: { label: string }) {
  const chars = Array.from(label).slice(0, COLUMNS);
  const rowOf = (bit: number) => (bit < 3 ? 8 - bit : 7 - bit);
  const bits = [0, 1, 2, 3, 4, 5, 6, 7];
  const punched = (all: boolean) =>
    chars.flatMap((char, x) =>
      bits.filter((bit) => all || (char.charCodeAt(0) >> bit) & 1).map((bit): [number, number] => [x, rowOf(bit)])
    );
  const box = { viewBox: `0 0 ${chars.length * 10} ${ROWS * 10}`, stroke: "var(--chassis)", strokeLinecap: "round" as const };
  return (
    <span aria-hidden className="relative block shrink-0">
      <svg {...box} className="h-[2.8125rem] w-auto">
        <path strokeWidth={4} d={dots(chars.map((_, x) => [x, FEED_ROW]))} />
        <path strokeWidth={7.8} d={dots(punched(false))} />
      </svg>
      <svg {...box} className="rubout absolute inset-0 h-[2.8125rem] w-auto">
        <path strokeWidth={7.8} d={dots(punched(true))} />
      </svg>
    </span>
  );
}

/** A link you can press: a plate of tape. */
export default function Tag({
  label,
  className = "",
  ...rest
}: { label: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children">) {
  return (
    <a className={`tag ${className}`} {...rest}>
      {label}
      <Code label={label} />
    </a>
  );
}
