import type { AnchorHTMLAttributes } from "react";

const ROWS = 9;
const FEED_ROW = 5; // from the top: tracks 8 to 4, the feed hole, tracks 3 to 1
const COLUMNS = 9;

/** A label's own ASCII, with every hole punched on a second layer above it. */
export function Code({ label }: { label: string }) {
  const chars = Array.from(label).slice(0, COLUMNS);
  const rowOf = (bit: number) => (bit < 3 ? 8 - bit : 7 - bit);
  const layer = (all: boolean) => (
    <svg
      viewBox={`0 0 ${chars.length * 10} ${ROWS * 10}`}
      className={`h-[2.8125rem] w-auto ${all ? "rubout absolute inset-0" : ""}`}
      fill="var(--bench)"
    >
      {chars.map((char, x) => (
        <g key={x}>
          {!all && <circle cx={x * 10 + 5} cy={FEED_ROW * 10 + 5} r={2} />}
          {[0, 1, 2, 3, 4, 5, 6, 7]
            .filter((bit) => all || (char.charCodeAt(0) >> bit) & 1)
            .map((bit) => (
              <circle key={bit} cx={x * 10 + 5} cy={rowOf(bit) * 10 + 5} r={3.9} />
            ))}
        </g>
      ))}
    </svg>
  );
  return (
    <span aria-hidden className="relative block shrink-0">
      {layer(false)}
      {layer(true)}
    </span>
  );
}

/** A link you can press: a torn piece of tape. */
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
