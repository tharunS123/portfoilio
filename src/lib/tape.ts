/**
 * Punched tape, drawn on a 2D canvas.
 *
 * The tape is the site's one visual motif: a single strip that runs end to
 * end. It is real 8-level tape, so every row of holes is one byte of the text
 * it carries (bit 1 at the bottom, the small sprocket hole after bit 3), and
 * the character is printed above its row the way tape printers did it.
 *
 * Nothing here touches React or the DOM; components hand in a context, a path
 * and a palette.
 */

export type Vec = { x: number; y: number };
export type RGB = [number, number, number];

export type TapePalette = {
  front: RGB;
  back: RGB;
  /** Printed characters on the front. */
  ink: string;
  /** The hairline along both cut edges, so white tape reads on white. */
  edge: string;
};

/** A centreline sampled densely enough to walk, with its running length. */
export type TapePath = { points: Vec[]; length: number; at: number[] };

/** Eight data tracks, one sprocket, a margin each side and a printed lane. */
export const LANES = 11.4;
/** Without the printed lane: eight tracks, one sprocket, a margin each side. */
export const BARE_LANES = 11;
const SPROCKET_LANE = 4;
export const DATA_LANES = [1, 2, 3, 5, 6, 7, 8, 9];

const encoder = new TextEncoder();

export type Row = { byte: number; char: string };

/** One row per byte; a multi-byte character prints on its first row only. */
export function encode(text: string): Row[] {
  return Array.from(text).flatMap((char) =>
    Array.from(encoder.encode(char), (byte, i) => ({ byte, char: i === 0 ? char : "" }))
  );
}

/** Sets track 8 so every row has an even number of holes, as 7-bit tape did. */
export function withParity(rows: Row[]): Row[] {
  return rows.map((row) => {
    let odd = 0;
    for (let bits = row.byte; bits; bits >>= 1) odd ^= bits & 1;
    return { ...row, byte: odd ? row.byte | 0x80 : row.byte };
  });
}

export function pathFrom(points: Vec[]): TapePath {
  const at = [0];
  for (let i = 1; i < points.length; i++) {
    at.push(at[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
  }
  return { points, at, length: at[at.length - 1] };
}

/**
 * Builds a path from its turns, the way a real strip bends: each turn spreads
 * its angle over a length, so curls come out round and the joins stay smooth.
 * The result is rotated and scaled to run from `start` to `end`.
 */
export function pathFromTurns(
  turns: { at: number; spread: number; angle: number }[],
  start: Vec,
  end: Vec,
  samples = 900
): TapePath {
  const raw: Vec[] = [{ x: 0, y: 0 }];
  const step = 1 / samples;
  let heading = 0;
  for (let i = 0; i < samples; i++) {
    const s = i * step;
    for (const turn of turns) {
      const u = (s - turn.at) / turn.spread;
      heading += (turn.angle * Math.exp(-u * u) * step) / (turn.spread * Math.sqrt(Math.PI));
    }
    const prev = raw[i];
    raw.push({ x: prev.x + Math.cos(heading) * step, y: prev.y + Math.sin(heading) * step });
  }
  const tail = raw[raw.length - 1];
  const rotate = Math.atan2(end.y - start.y, end.x - start.x) - Math.atan2(tail.y, tail.x);
  const scale = Math.hypot(end.x - start.x, end.y - start.y) / Math.hypot(tail.x, tail.y);
  const cos = Math.cos(rotate) * scale;
  const sin = Math.sin(rotate) * scale;
  return pathFrom(raw.map((p) => ({ x: start.x + p.x * cos - p.y * sin, y: start.y + p.x * sin + p.y * cos })));
}

/** Points at each arc length in `stops`, which must be ascending. */
function sample(path: TapePath, stops: number[]): Vec[] {
  const { points, at } = path;
  let i = 1;
  return stops.map((s) => {
    while (i < points.length - 1 && at[i] < s) i++;
    const t = (s - at[i - 1]) / (at[i] - at[i - 1] || 1);
    const a = points[i - 1];
    const b = points[i];
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  });
}

const shade = ([r, g, b]: RGB, k: number) =>
  `rgb(${Math.round(Math.min(255, r * k))} ${Math.round(Math.min(255, g * k))} ${Math.round(Math.min(255, b * k))})`;

const mod = (n: number, m: number) => ((n % m) + m) % m;

export type DrawOptions = {
  path: TapePath;
  rows: Row[];
  /** Width of the strip in px. */
  width: number;
  palette: TapePalette;
  /** How far the tape has been pulled along its path, in px. */
  feed?: number;
  /** Draws only up to this arc length, for running the tape in. */
  until?: number;
  /**
   * `standing`: the strip stands on its edge on a surface seen from above, so
   * curls show its back. `flat`: it lies face up.
   */
  pose?: "standing" | "flat";
  /** Camera height for the standing pose: 0 is level, PI/2 is straight down. */
  tilt?: number;
  /**
   * Overrides `tilt` with a planometric view: the path is seen in true plan
   * and the strip stands at its full width. It then lines up with a flat strip
   * of the same width, so a heading can run straight into a drawing.
   */
  upright?: boolean;
  /** Turn the tape over where this returns true for the direction of travel. */
  turned?: (slope: number) => boolean;
  /**
   * Print the characters above their rows. Without the printed lane the tracks
   * are centred on the strip, matching the Leader typeface.
   */
  print?: boolean;
  /** Repeat the text to fill the path. Off, rows past the end are blank tape. */
  repeat?: boolean;
};

/** Light from the front left, as a direction on the surface. */
const LIGHT = { x: -0.55, y: 0.835 };

/**
 * How bright satin metal looks for a given angle to the light: a soft falloff
 * with a narrow highlight on top. Values above 1 clip toward white.
 */
const satin = (facing: number) => 0.42 + 0.46 * facing + 0.26 * facing ** 10;
/** Tape running straight across. Upright scenes are scaled so this is 1. */
const STRAIGHT = satin(LIGHT.y);

export function drawTape(ctx: CanvasRenderingContext2D, options: DrawOptions) {
  // Printed characters use whatever face the canvas element inherits.
  const font = getComputedStyle(ctx.canvas).fontFamily;
  const {
    path,
    rows,
    width,
    palette,
    feed = 0,
    until = path.length,
    pose = "standing",
    tilt = 0.62,
    upright = false,
    turned,
    print = true,
    repeat = true,
  } = options;

  const lane = width / (print ? LANES : BARE_LANES);
  const base = print ? 0 : lane / 2;
  const pitch = lane; // rows sit as far apart as tracks, as on the real thing
  const last = Math.min(until, path.length);
  if (last < pitch || rows.length === 0) return;

  const phase = mod(feed, pitch);
  const firstRow = -Math.floor(feed / pitch);
  const count = Math.floor((last - phase) / pitch);
  const stops = Array.from({ length: count + 1 }, (_, i) => phase + i * pitch);
  const spots = sample(path, stops);

  const standing = pose === "standing" && !upright;
  const flatten = standing ? Math.sin(tilt) : 1;
  const rise = standing ? Math.cos(tilt) : 1;

  // Brightness at each joint, so neighbouring rows blend instead of banding.
  const facing: boolean[] = [];
  const light: number[] = [];
  for (let i = 0; i < count; i++) {
    const dx = spots[i + 1].x - spots[i].x;
    const dy = spots[i + 1].y - spots[i].y;
    const len = Math.hypot(dx, dy) || 1;
    const front = dx >= 0;
    const over = turned?.(dy / (dx || 1e-6)) ?? false;
    const nx = front ? -dy / len : dy / len;
    const ny = front ? dx / len : -dx / len;
    facing.push(front !== over);
    light.push(pose === "flat" ? 1 : satin(Math.max(0, nx * LIGHT.x + ny * LIGHT.y)) / (upright ? STRAIGHT : 1));
  }

  const order = Array.from({ length: count }, (_, i) => i);
  if (pose === "standing") {
    order.sort((a, b) => spots[a].y + spots[a + 1].y - spots[b].y - spots[b + 1].y);
  }

  const dataHole = lane * 0.36;
  const sprocketHole = lane * 0.21;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${lane * 1.15}px ${font}`;

  for (const i of order) {
    const a = spots[i];
    const b = spots[i + 1];
    const dx = (b.x - a.x) / pitch;
    const dy = (b.y - a.y) / pitch;
    const front = pose === "flat" || facing[i];

    // Local space: x runs along the tape (0..pitch), y down its face (0..width).
    ctx.save();
    if (pose === "standing") {
      ctx.transform(dx, dy * flatten, 0, rise, a.x, a.y * flatten - width * rise);
    } else {
      ctx.transform(dx, dy, -dy, dx, a.x + (dy * width) / 2, a.y - (dx * width) / 2);
    }

    const index = firstRow + i;
    const inText = repeat || (index >= 0 && index < rows.length);
    const row = inText ? rows[mod(index, rows.length)] : undefined;

    const colour = front ? palette.front : palette.back;
    const from = light[Math.max(0, i - 1)];
    const prevSame = i > 0 && facing[i - 1] === facing[i];
    const start = prevSame ? (from + light[i]) / 2 : light[i];
    const nextSame = i < count - 1 && facing[i + 1] === facing[i];
    const end = nextSame ? (light[i + 1] + light[i]) / 2 : light[i];
    if (Math.abs(start - end) < 0.004) {
      ctx.fillStyle = shade(colour, light[i]);
    } else {
      const gradient = ctx.createLinearGradient(0, 0, pitch, 0);
      gradient.addColorStop(0, shade(colour, start));
      gradient.addColorStop(1, shade(colour, end));
      ctx.fillStyle = gradient;
    }

    // One path with the holes cut out, so whatever is behind shows through.
    // The slight overlap hides the seam between rows.
    const cx = pitch / 2;
    const holes = new Path2D();
    const hole = (laneIndex: number, radius: number) => {
      const y = width - base - laneIndex * lane;
      holes.moveTo(cx + radius, y);
      holes.arc(cx, y, radius, 0, Math.PI * 2);
    };
    hole(SPROCKET_LANE, sprocketHole);
    if (row) {
      DATA_LANES.forEach((laneIndex, bit) => {
        if (row.byte & (1 << bit)) hole(laneIndex, dataHole);
      });
    }
    const sheet = new Path2D(holes);
    sheet.rect(0, 0, pitch + 0.6, width);
    ctx.fill(sheet, "evenodd");

    // A fine rim gives each hole the tape's thickness, and keeps the punches
    // readable where lit tape is nearly as bright as the page behind it.
    ctx.strokeStyle = palette.edge;
    ctx.lineWidth = 0.7;
    ctx.stroke(holes);

    ctx.fillStyle = palette.edge;
    ctx.fillRect(0, 0, pitch + 0.6, 0.75);
    ctx.fillRect(0, width - 0.75, pitch + 0.6, 0.75);

    if (print && front && row?.char.trim()) {
      ctx.fillStyle = palette.ink;
      ctx.fillText(row.char, cx, lane * 0.95);
    }
    ctx.restore();
  }
}

/**
 * The soft contact shadow under a standing tape: its footprint stroked a few
 * times, wide to narrow, so the edge falls off. Canvas blur filters would be
 * shorter but aren't available everywhere.
 */
export function drawShadow(
  ctx: CanvasRenderingContext2D,
  path: TapePath,
  { until = path.length, tilt = 0.62, width, colour }: { until?: number; tilt?: number; width: number; colour: string }
) {
  const layers = 18;
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineJoin = "round";
  ctx.globalAlpha = 1 / layers;
  ctx.beginPath();
  for (let i = 0; i < path.points.length && path.at[i] <= until; i += 4) {
    const p = path.points[i];
    ctx.lineTo(p.x + width * 0.2, p.y * Math.sin(tilt) + width * 0.04);
  }
  for (let i = 0; i < layers; i++) {
    ctx.lineWidth = width * (0.64 - i * 0.034);
    ctx.stroke();
  }
  ctx.restore();
}

/** Reads a `#rrggbb` custom property off an element. */
function readColour(styles: CSSStyleDeclaration, name: string): RGB {
  const hex = styles.getPropertyValue(name).trim();
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
}

/** The tape's colours, from the `--tape-*` properties in globals.css. */
export function readPalette(styles: CSSStyleDeclaration): TapePalette {
  return {
    front: readColour(styles, "--tape-front"),
    back: readColour(styles, "--tape-back"),
    ink: styles.getPropertyValue("--tape-ink"),
    edge: styles.getPropertyValue("--tape-edge"),
  };
}

export const mix = (a: RGB, b: RGB, t: number) => a.map((v, i) => v + (b[i] - v) * t) as RGB;
export const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 4;
