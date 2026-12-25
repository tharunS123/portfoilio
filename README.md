# Tharun Kumar Senthilkumar: portfolio

A single-page portfolio built with Next.js 16, React 19, Tailwind CSS v4 and TypeScript, deployed on Vercel.

## Content

Everything the page says lives in [`src/data/resume.ts`](src/data/resume.ts), taken from the master resume. Edit that file to change a role, project, skill or link; the components only lay it out.

Project screenshots are in `src/assets/projects/`. All of them were already public in each project's own repository or site:

| Image | Source |
| --- | --- |
| `aster-meetings`, `aster-notes`, `aster-insights`, `aster-style` | [Aster's site](https://aster-local.vercel.app/) `assets/` |
| `aster-pill-*.webp` | [Aster](https://github.com/tharunS123/Aster) `assets/screenshots/` |
| `chief-of-staff.webp` | [Chief-of-Staff](https://github.com/tharunS123/Chief-of-Staff) `assets/example-run.png` |
| `chief-of-staff-fan.webp`, `signalist-ticker.webp` | Generated with Higgsfield (default image model) for the Chief of Staff and Signalist stages. |
| `signalist.webp` | [stockapp](https://github.com/tharunS123/stockapp) `public/assets/images/dashboard.png` (cropped) |

## Design

- **Type:** the system font stack, so Apple devices get SF Pro; Inter loads for everyone else. Tracking tightens and leading closes as size grows (`.t-display`, `.t-section`, `.t-title` in `globals.css`).
- **Colour:** one neutral palette and one blue accent, defined as CSS variables that switch with the system light or dark appearance. Project media sits on its own fixed ground (`.stage-*`) in that project's colours.
- **Surfaces:** rounded cards on a light grey band, a translucent sticky bar with a hairline only once content scrolls under it.

## The tape

The one visual motif is a strip of punched paper tape that runs end to end. It is drawn live on canvas by [`src/lib/tape.ts`](src/lib/tape.ts), with no animation or 3D library, and the holes are real: each row is one byte of the text it carries.

| Where | What it does |
| --- | --- |
| Hero | Punched with the headline. Runs in once, then feeds as you scroll; you can grab and throw it. |
| Aster | Hold the button and the tape folds into a waveform; let go and the sentence is inserted. No microphone is used. |
| Chief of Staff | A generated photograph of one strip fanning into eight, one per specialist. |
| Signalist | A generated photograph of ticker tape folded into a rising line. The shape is decorative, not data. |
| Earlier projects | A short strip punched with the project's name. |
| Contact | Punches a note as you type it. The button opens an email with that note; the page sends nothing itself. |

`useCanvas` draws a frame only when something changed and the canvas is on screen, so the page does no work at rest. With reduced motion the tape is drawn once, in place, and never travels. All canvases are decorative and hidden from assistive technology.

Everything else is CSS: sections fade in once, hairlines draw left to right, and scroll-linked effects use `animation-timeline` where the browser has it. Content is visible with JavaScript off. Reduced transparency and increased contrast are honoured.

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
  components/   one per section, plus the tape scenes (HeroTape, AsterDemo, …)
  hooks/        useCanvas (draws on demand)
  lib/          tape.ts (geometry and drawing)
  data/         resume.ts (all copy)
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
