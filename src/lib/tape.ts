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
  /** 0 to 1: how far the front has turned to the back's colour. */
  live?: number;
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

/** Brightness steps kept ready for each row. 1 must be one of them exactly. */
const DARKEST = 0.4;
const STEP = 0.02;
const SHADES = 39;
/** Clear pixels between brightness steps, so one never bleeds into the next. */
const GUTTER = 2;

type Sheet = {
  key: string;
  image: HTMLCanvasElement;
  slots: Map<string, number>;
  faces: number;
  tile: { width: number; height: number };
};

const BLANK: Row = { byte: 0, char: "" };
const rowKey = (row: Row) => `${row.byte}${row.char}`;
const sheets = new WeakMap<HTMLCanvasElement, Sheet>();

/** Printed characters are redone once, when the page's own type has arrived. */
let typeReady = false;
if (typeof document !== "undefined") document.fonts?.ready.then(() => (typeReady = true));

/**
 * Cutting holes is slow: every one is a curve, and a long tape has thousands.
 * So each distinct row is punched once, in every brightness, onto a sprite sheet that belongs to the canvas. Drawing a tape is then one
 * image stamp per row.
 */
function sheetFor(
  canvas: HTMLCanvasElement,
  {
    rows, width, palette, print, ratio, faces,
  }: { rows: Row[]; width: number; palette: TapePalette; print: boolean; ratio: number; faces: number }
): Sheet {
  const key = [width, ratio, print && typeReady, palette.front, palette.back].join();
  const known = sheets.get(canvas);
  const same = known?.key === key;
  if (same && known.faces >= faces && rows.every((row) => known.slots.has(rowKey(row)))) return known;

  const slots = new Map<string, number>();
  const distinct: Row[] = [];
  for (const row of [BLANK, ...rows]) {
    if (slots.has(rowKey(row))) continue;
    slots.set(rowKey(row), distinct.length);
    distinct.push(row);
  }

  const lane = width / (print ? LANES : BARE_LANES);
  const base = print ? 0 : lane / 2;
  const tile = { width: Math.ceil(lane * ratio), height: Math.ceil(width * ratio) };
  const across = distinct.length * tile.width;

  const surface = (w: number, h: number) => {
    const element = document.createElement("canvas");
    element.width = w;
    element.height = h;
    return { element, ctx: element.getContext("2d")! };
  };

  // The metal with its holes, and what is printed on it, for one face each.
  const metal = surface(across, tile.height);
  const marks = Array.from({ length: faces }, () => surface(across, tile.height));
  const font = `700 ${lane * 1.15}px ${getComputedStyle(canvas).fontFamily}`;

  distinct.forEach((row, slot) => {
    const holes = new Path2D();
    const punch = (laneIndex: number, radius: number) => {
      const y = width - base - laneIndex * lane;
      holes.moveTo(lane / 2 + radius, y);
      holes.arc(lane / 2, y, radius, 0, Math.PI * 2);
    };
    punch(SPROCKET_LANE, lane * 0.21);
    DATA_LANES.forEach((laneIndex, bit) => {
      if (row.byte & (1 << bit)) punch(laneIndex, lane * 0.36);
    });
    const plate = new Path2D(holes);
    plate.rect(0, 0, lane, width);

    for (const { ctx } of [metal, ...marks]) {
      ctx.setTransform(tile.width / lane, 0, 0, tile.height / width, slot * tile.width, 0);
    }
    metal.ctx.fill(plate, "evenodd");

    marks.forEach(({ ctx }, face) => {
      // A fine rim gives each hole the tape's thickness, and keeps the punches
      // readable where lit tape is nearly as bright as the page behind it.
      ctx.strokeStyle = palette.edge;
      ctx.lineWidth = 0.7;
      ctx.stroke(holes);
      ctx.fillStyle = palette.edge;
      ctx.fillRect(0, 0, lane, 0.75);
      ctx.fillRect(0, width - 0.75, lane, 0.75);
      if (print && face === 0 && row.char.trim()) {
        ctx.fillStyle = palette.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = font;
        ctx.fillText(row.char, lane / 2, lane * 0.95);
      }
    });
  });

  const step = tile.height + GUTTER;
  const { element: image, ctx } = surface(across * faces, step * SHADES);
  [palette.front, palette.back].slice(0, faces).forEach((colour, face) => {
    for (let i = 0; i < SHADES; i++) {
      const [x, y] = [face * across, i * step];
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(metal.element, x, y);
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = shade(colour, DARKEST + i * STEP);
      ctx.fillRect(x, y, across, tile.height);
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(marks[face].element, x, y);
    }
  });

  const sheet = { key, image, slots, faces, tile };
  sheets.set(canvas, sheet);
  return sheet;
}

export function drawTape(ctx: CanvasRenderingContext2D, options: DrawOptions) {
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
    live = 0,
  } = options;

  const pitch = width / (print ? LANES : BARE_LANES); // rows sit as far apart as tracks
  const last = Math.min(until, path.length);
  if (last < pitch || rows.length === 0) return;

  const view = ctx.getTransform(); // the scene's own scale
  const phase = mod(feed, pitch);
  const firstRow = -Math.floor(feed / pitch);
  const count = Math.floor((last - phase) / pitch);
  const spots = sample(path, Array.from({ length: count + 1 }, (_, i) => phase + i * pitch));

  const standing = pose === "standing" && !upright;
  const flatten = standing ? Math.sin(tilt) : 1;
  const rise = standing ? Math.cos(tilt) : 1;

  // Far rows first, so near ones cover them.
  const order = Array.from({ length: count }, (_, i) => i);
  if (standing) {
    order.sort((a, b) => spots[a].y + spots[a + 1].y - spots[b].y - spots[b + 1].y);
  }

  // Which way each row faces, and how much light it catches there.
  const facings = order.map((i) => {
    const dx = (spots[i + 1].x - spots[i].x) / pitch;
    const dy = (spots[i + 1].y - spots[i].y) / pitch;
    if (pose === "flat") return { dx, dy, front: true, light: 1 };
    const side = dx >= 0 ? 1 : -1;
    const facing = (side * (dx * LIGHT.y - dy * LIGHT.x)) / (Math.hypot(dx, dy) || 1);
    const over = turned?.(dy / (dx || 1e-6)) ?? false;
    return { dx, dy, front: dx >= 0 !== over, light: satin(Math.max(0, facing)) / (upright ? STRAIGHT : 1) };
  });

  const faces = live > 0 || facings.some((f) => !f.front) ? 2 : 1;
  const { image, slots, tile } = sheetFor(ctx.canvas, { rows, width, palette, print, ratio: view.a, faces });
  const across = slots.size * tile.width;

  ctx.save();
  order.forEach((i, nth) => {
    const a = spots[i];
    const { dx, dy, front, light } = facings[nth];

    const index = firstRow + i;
    const inText = repeat || (index >= 0 && index < rows.length);
    const slot = slots.get(rowKey(inText ? rows[mod(index, rows.length)] : BLANK)) ?? 0;
    const bright = Math.round(clamp((light - DARKEST) / STEP, 0, SHADES - 1));

    // Local space: x runs along the tape (0..pitch), y down its face (0..width).
    const m =
      pose === "standing"
        ? [dx, dy * flatten, 0, rise, a.x, a.y * flatten - width * rise]
        : [dx, dy, -dy, dx, a.x + (dy * width) / 2, a.y - (dx * width) / 2];
    ctx.setTransform(
      view.a * m[0], view.d * m[1], view.a * m[2], view.d * m[3],
      view.a * m[4] + view.e, view.d * m[5] + view.f
    );

    const stamp = (face: 0 | 1, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.drawImage(
        image,
        face * across + slot * tile.width, bright * (tile.height + GUTTER), tile.width, tile.height,
        0, 0, pitch + 0.6, width // the slight overlap hides the seam between rows
      );
    };
    if (!front || live < 1) stamp(front ? 0 : 1, 1);
    if (front && live > 0) stamp(1, live);
  });
  ctx.restore();
}

const shadows = new WeakMap<HTMLCanvasElement, { key: string; image: HTMLCanvasElement }>();

/**
 * The soft contact shadow under a standing tape: its footprint stroked a few
 * times, wide to narrow, so the edge falls off. It is all blur, so it is drawn
 * at a quarter of the size, and only again when the tape's outline changes.
 */
export function drawShadow(
  ctx: CanvasRenderingContext2D,
  path: TapePath,
  { until = path.length, tilt = 0.62, width, colour }: { until?: number; tilt?: number; width: number; colour: string }
) {
  const { canvas } = ctx;
  const scale = 0.25;
  const ratio = ctx.getTransform().a;
  const key = [canvas.width, canvas.height, path.length, until, width, colour].join();
  let shadow = shadows.get(canvas);

  if (shadow?.key !== key) {
    const image = shadow?.image ?? document.createElement("canvas");
    image.width = Math.ceil((canvas.width / ratio) * scale);
    image.height = Math.ceil((canvas.height / ratio) * scale);
    const small = image.getContext("2d")!;
    const layers = 12;
    small.scale(scale, scale);
    small.strokeStyle = colour;
    small.lineJoin = "round";
    small.globalAlpha = 1 / layers;
    small.beginPath();
    for (let i = 0; i < path.points.length && path.at[i] <= until; i += 6) {
      const p = path.points[i];
      small.lineTo(p.x + width * 0.2, p.y * Math.sin(tilt) + width * 0.04);
    }
    for (let i = 0; i < layers; i++) {
      small.lineWidth = width * (0.64 - i * 0.05);
      small.stroke();
    }
    shadow = { key, image };
    shadows.set(canvas, shadow);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(shadow.image, 0, 0, shadow.image.width / scale, shadow.image.height / scale);
  ctx.imageSmoothingQuality = "low";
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

export const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 4;
