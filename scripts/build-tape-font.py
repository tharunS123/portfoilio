"""Builds the site's display face, Leader, from the letter patterns below.

Tape operators punched "readable leader": letters big enough to read by eye,
one hole per dot, eight tracks tall. Two cuts come out of the same drawings:

  leader-tape.woff2   with the small sprocket holes running through, between
                      tracks 3 and 4, exactly where the feed wheel needs them
  leader-plain.woff2  without them, for letters not set along a tape

Every column is a tenth of an em, so at any size a letter's holes land on the
same pitch as the tape. Spaces carry sprocket holes too: a run of them is
blank tape.

    pip install fonttools brotli
    python scripts/build-tape-font.py
"""

from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

PITCH = 100
HOLE = 41
PLAIN_HOLE = 46  # heavier, because it is also used small
SPROCKET = 21
TRACKS = 8
FEED_AFTER = 3  # tracks below the sprocket row

# Eight rows, top (track 8) to bottom (track 1).
LETTERS = {
    "A": "01110 10001 10001 10001 11111 10001 10001 10001",
    "B": "11110 10001 10001 11110 10001 10001 10001 11110",
    "C": "01110 10001 10000 10000 10000 10000 10001 01110",
    "D": "11110 10001 10001 10001 10001 10001 10001 11110",
    "E": "11111 10000 10000 11110 10000 10000 10000 11111",
    "F": "11111 10000 10000 11110 10000 10000 10000 10000",
    "G": "01110 10001 10000 10000 10111 10001 10001 01110",
    "H": "10001 10001 10001 11111 10001 10001 10001 10001",
    "I": "111 010 010 010 010 010 010 111",
    "J": "00111 00001 00001 00001 00001 00001 10001 01110",
    "K": "10001 10001 10010 11100 10010 10001 10001 10001",
    "L": "10000 10000 10000 10000 10000 10000 10000 11111",
    "M": "1000001 1100011 1010101 1001001 1000001 1000001 1000001 1000001",
    "N": "100001 110001 101001 101001 100101 100101 100011 100001",
    "O": "01110 10001 10001 10001 10001 10001 10001 01110",
    "P": "11110 10001 10001 10001 11110 10000 10000 10000",
    "Q": "01110 10001 10001 10001 10001 10101 10010 01101",
    "R": "11110 10001 10001 10001 11110 10010 10001 10001",
    "S": "01111 10000 10000 01110 00001 00001 00001 11110",
    "T": "11111 00100 00100 00100 00100 00100 00100 00100",
    "U": "10001 10001 10001 10001 10001 10001 10001 01110",
    "V": "10001 10001 10001 10001 10001 01010 01010 00100",
    "W": "1000001 1000001 1000001 1000001 1001001 1010101 1100011 1000001",
    "X": "10001 10001 01010 00100 00100 01010 10001 10001",
    "Y": "10001 10001 10001 01010 00100 00100 00100 00100",
    "Z": "11111 00001 00010 00100 00100 01000 10000 11111",
    "0": "01110 10001 10011 10101 10101 11001 10001 01110",
    "1": "010 110 010 010 010 010 010 111",
    "2": "01110 10001 00001 00010 00100 01000 10000 11111",
    "3": "11110 00001 00001 01110 00001 00001 00001 11110",
    "4": "00010 00110 01010 10010 10010 11111 00010 00010",
    "5": "11111 10000 10000 11110 00001 00001 10001 01110",
    "6": "01110 10000 10000 11110 10001 10001 10001 01110",
    "7": "11111 00001 00001 00010 00100 00100 00100 00100",
    "8": "01110 10001 10001 01110 10001 10001 10001 01110",
    "9": "01110 10001 10001 10001 01111 00001 00001 01110",
    ".": "0 0 0 0 0 0 0 1",
    ",": "00 00 00 00 00 01 01 10",
    "'": "1 1 0 0 0 0 0 0",
    "’": "1 1 0 0 0 0 0 0",
    "-": "000 000 000 000 111 000 000 000",
    "–": "0000 0000 0000 0000 1111 0000 0000 0000",
    "/": "00001 00001 00010 00010 00100 00100 01000 10000",
    "&": "01100 10010 10010 01100 10101 10010 10010 01101",
    "+": "00000 00000 00100 00100 11111 00100 00100 00000",
    "!": "1 1 1 1 1 0 0 1",
    "?": "01110 10001 00001 00010 00100 00100 00000 00100",
    ":": "0 0 1 0 0 0 1 0",
}
SPACE_COLUMNS = 3


def disc(pen, cx, cy, r):
    """A circle as eight quadratic arcs, wound the way TrueType fills."""
    k = r * 0.41421356
    points = [(0, r), (k, r), (r, k), (r, -k), (k, -r), (-k, -r), (-r, -k), (-r, k), (-k, r)]
    at = [(round(cx + x), round(cy + y)) for x, y in points]
    # On-curve points between consecutive controls are implied.
    pen.moveTo(at[0])
    pen.qCurveTo(*at[1:], at[0])
    pen.closePath()


def build(name, sprockets, out):
    rows = TRACKS + (1 if sprockets else 0)

    def height(track):  # 1 at the bottom to 8 at the top
        lift = 1 if sprockets and track > FEED_AFTER else 0
        return (track - 1 + lift) * PITCH + PITCH // 2

    glyphs, metrics, cmap = {}, {}, {}

    def dot(radius):
        pen = TTGlyphPen(None)
        disc(pen, 0, 0, radius)
        return pen.glyph()

    glyphs["hole"], metrics["hole"] = dot(HOLE if sprockets else PLAIN_HOLE), (PITCH, 0)
    glyphs["feed"], metrics["feed"] = dot(SPROCKET), (PITCH, 0)

    def compose(columns, dots):
        # References to one shared dot keep the file tiny.
        pen = TTGlyphPen({"hole": None, "feed": None})
        for column, track in dots:
            pen.addComponent("hole", (1, 0, 0, 1, column * PITCH + PITCH // 2, height(track)))
        if sprockets:
            for column in range(columns):
                y = FEED_AFTER * PITCH + PITCH // 2
                pen.addComponent("feed", (1, 0, 0, 1, column * PITCH + PITCH // 2, y))
        return pen.glyph()

    glyphs[".notdef"], metrics[".notdef"] = TTGlyphPen(None).glyph(), (4 * PITCH, 0)
    glyphs["space"] = compose(SPACE_COLUMNS, [])
    metrics["space"] = (SPACE_COLUMNS * PITCH, 0)
    cmap[0x20] = cmap[0xA0] = "space"

    for char, art in LETTERS.items():
        lines = art.split()
        assert len(lines) == TRACKS and len({len(line) for line in lines}) == 1, char
        columns = len(lines[0]) + 1  # one blank row after every letter
        dots = [(c, TRACKS - r) for r, line in enumerate(lines) for c, bit in enumerate(line) if bit == "1"]
        glyph = f"u{ord(char):04X}"
        glyphs[glyph], metrics[glyph] = compose(columns, dots), (columns * PITCH, 0)
        cmap[ord(char)] = glyph
        if char.isalpha():
            cmap[ord(char.lower())] = glyph  # tape has one case

    order = [".notdef", "space"] + sorted(g for g in glyphs if g not in (".notdef", "space"))
    top, bottom = (rows + 1) * PITCH, -PITCH  # a margin of one row each side
    builder = FontBuilder(1000, isTTF=True)
    builder.setupGlyphOrder(order)
    builder.setupCharacterMap(cmap)
    builder.setupGlyf({g: glyphs[g] for g in order})
    glyf = builder.font["glyf"]
    for g in order:
        glyf[g].recalcBounds(glyf)
    builder.setupHorizontalMetrics({g: (metrics[g][0], getattr(glyf[g], "xMin", 0)) for g in order})
    builder.setupHorizontalHeader(ascent=top, descent=bottom)
    builder.setupNameTable({"familyName": name, "styleName": "Regular"})
    builder.setupOS2(
        version=4,
        sTypoAscender=top, sTypoDescender=bottom, sTypoLineGap=0, usWinAscent=top, usWinDescent=-bottom,
        sCapHeight=rows * PITCH, sxHeight=rows * PITCH, fsSelection=0x40 | 0x80,
    )
    builder.setupPost()
    builder.font.flavor = "woff2"
    builder.save(out)
    print(out, out.stat().st_size, "bytes")


if __name__ == "__main__":
    fonts = Path(__file__).resolve().parent.parent / "src" / "fonts"
    build("Leader Tape", True, fonts / "leader-tape.woff2")
    build("Leader Plain", False, fonts / "leader-plain.woff2")
