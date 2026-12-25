/**
 * One character as one row of tape, across the page's eight tracks. Track 1 is
 * on the left; the small hole after track 3 is the feed hole.
 */
export default function ByteRow({ char, className = "" }: { char: string; className?: string }) {
  const byte = char.charCodeAt(0);
  const hole = (bit: number) => (
    <i key={bit} data-bit={(byte >> bit) & 1} style={{ "--n": bit } as React.CSSProperties} />
  );
  return (
    <div aria-hidden className={`byte ${className}`}>
      {[0, 1, 2].map(hole)}
      <i className="feed-hole" />
      {[3, 4, 5, 6, 7].map(hole)}
    </div>
  );
}
