/**
 * One character as one row of tape, across the page's eight tracks. Track 1 is
 * on the left; the small hole after track 3 is the feed hole. With `note`, the
 * reading is printed at the end of the row.
 */
export default function ByteRow({ char, note = false, className = "" }: { char: string; note?: boolean; className?: string }) {
  const byte = char.charCodeAt(0);
  const hole = (bit: number) => (
    <i key={bit} data-bit={(byte >> bit) & 1} style={{ "--n": bit } as React.CSSProperties} />
  );
  return (
    <div aria-hidden className={`byte relative ${className}`}>
      {[0, 1, 2].map(hole)}
      <i className="feed-hole" />
      {[3, 4, 5, 6, 7].map(hole)}
      {note && (
        <span className="byte-note">
          0x{byte.toString(16).toUpperCase()} = {char}
        </span>
      )}
    </div>
  );
}
