# Tharun Kumar Senthilkumar: portfolio

A single-page portfolio built with Next.js 16, React 19, Tailwind CSS v4 and TypeScript, deployed on Vercel.

## Content

Everything the page says lives in [`src/data/resume.ts`](src/data/resume.ts), taken from the master resume. Edit that file to change a role, project, skill or link; the components only lay it out.

Which role or project used each skill is in [`src/data/tracks.ts`](src/data/tracks.ts); every entry there is stated in `resume.ts`.

Project screenshots are in `src/assets/projects/`. All of them were already public in each project's own repository or site:

| Image | Source |
| --- | --- |
| `aster-meetings`, `aster-notes`, `aster-insights`, `aster-style` | [Aster's site](https://aster-local.vercel.app/) `assets/` |
| `aster-pill-*.webp` | [Aster](https://github.com/tharunS123/Aster) `assets/screenshots/` |
| `chief-of-staff.webp` | [Chief-of-Staff](https://github.com/tharunS123/Chief-of-Staff) `assets/example-run.png`, recoloured to look printed on the metal |
| `signalist.webp` | [stockapp](https://github.com/tharunS123/stockapp) `public/assets/images/dashboard.png` (cropped) |

## Design

The site is a tape reader: aluminised punched tape running through a gunmetal instrument panel. Six rules keep it consistent:

1. **Orange means live.** It is the colour of flight-test wiring, and it marks what is lit, selected, held or moving. The only other place it appears is the reverse of the tape and the line under a link. Everything else is metal, panel or print.
2. **Every hole shows the panel.** Headings on tape and section markers both follow it.
3. **Headings are punched.** They are set in Leader, a typeface made for this site from tape holes, the way operators labelled real tape. It is ordinary text: selectable, and read normally by screen readers. Text is set in B612, drawn for Airbus cockpit screens, and data (dates, stacks, readings) in its mono cut.
4. **The grid is the tape's.** Eight tracks, with the feed holes after the third. Sections sit on it.
5. **Sections open with a byte.** A row of holes gives the section's initial in ASCII, with its reading printed beside it.
6. **Anything you can press is a plate of tape carrying its own label in code.** Pointing at it makes it live and punches every hole, which is how operators rubbed out a row; pressing it feeds the tape forward.

There is one appearance rather than a light and a dark theme.

## The tape

| Where | What it does |
| --- | --- |
| Top edge | A slim tape feeds in from the left as you scroll, showing how far down the page you are. There is no navigation bar. |
| Hero | The headline over three strips, then a live ribbon punched with the same words in ASCII. You can grab and throw it. |
| Aster | The name's tape runs on into a waveform. Hold the button and it goes live and folds with the voice; let go and the sentence is written. No microphone is used. |
| Chief of Staff | The name's tape is slit along its eight tracks, one per specialist. |
| Signalist | The name's tape folds into a price line. The shape is decorative, not data. |
| Skills | Four tapes, one per group, beside a bank of switches: choosing a role or project lights the skills it used. Radio buttons and CSS, no script. |
| Contact | Punches a note as you type it. The button opens an email with that note; the page sends nothing itself. |

[`src/lib/tape.ts`](src/lib/tape.ts) draws the live tape on canvas, with no animation or 3D library. Only tape moves; text never animates in. With reduced motion everything is drawn once, in place. Canvases are decorative and hidden from assistive technology, and all content is readable with JavaScript off.

## Performance

- **Scrolling never draws a canvas.** Finished drawings stay put and the browser moves them, so scrolling costs almost nothing on the main thread. The progress tape is a CSS scroll-driven animation.
- **Holes are cut once.** Each distinct row of a tape is punched onto a sprite sheet, and drawing a tape stamps it row by row. Cutting them afresh each frame was about nine times slower.
- **Nothing runs at rest.** `useCanvas` draws a frame only when the scene changed and is on screen.
- **Little is loaded up front.** Three small fonts are preloaded, and the other Aster windows are fetched when someone reaches for the switcher.

To change a letter in Leader, edit the patterns in [`scripts/build-tape-font.py`](scripts/build-tape-font.py) and run it.

## Development

```sh
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Structure

```
src/
  app/          layout, page, global styles
  components/   one per section, plus the tape scenes and shared pieces
                (Strip, ByteRow, Tag)
  data/         resume.ts (all copy), tracks.ts (where each skill was used)
  fonts/        Leader, built by scripts/build-tape-font.py
  hooks/        useCanvas (draws on demand)
  lib/          tape.ts (geometry and drawing)
  assets/       project screenshots
```

## License

MIT License

Copyright (c) 2025 Tharun Kumar Senthilkumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
