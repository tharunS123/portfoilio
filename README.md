# Tharun Kumar Senthilkumar: portfolio

A single-page portfolio built with Next.js 16, React 19, Tailwind CSS v4 and TypeScript, deployed on Vercel.

## Content

Everything the page says lives in [`src/data/resume.ts`](src/data/resume.ts), taken from the master resume. Edit that file to change a role, project, skill or link; the components only lay it out.

Project screenshots are in `src/assets/projects/` and come from each project's own repository:

| Image | Source |
| --- | --- |
| `aster-*.webp` | [Aster](https://github.com/tharunS123/Aster) `assets/screenshots/` |
| `chief-of-staff.webp` | [Chief-of-Staff](https://github.com/tharunS123/Chief-of-Staff) `assets/example-run.png` |
| `signalist.webp` | [stockapp](https://github.com/tharunS123/stockapp) `public/assets/images/dashboard.png` (cropped) |

## Design

- **Type:** the system font stack, so Apple devices get SF Pro; Inter loads for everyone else. Tracking tightens and leading closes as size grows (`.t-display`, `.t-section`, `.t-title` in `globals.css`).
- **Colour:** one neutral palette and one blue accent, defined as CSS variables that switch with the system light or dark appearance. Screenshots swap with it too.
- **Surfaces:** rounded cards on a light grey band, a translucent sticky bar with a hairline only once content scrolls under it.
- **Motion:** buttons respond on press; sections fade in once. Content is visible with JavaScript off, and reduced motion keeps the fade and drops the travel. Reduced transparency and increased contrast are honoured.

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
  components/   Navbar, Hero, Work, Experience, Skills, Background, Contact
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
