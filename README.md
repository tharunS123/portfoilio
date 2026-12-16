# Tharun Kumar Senthilkumar — Portfolio

[Live preview](https://portfoilio-dun.vercel.app/) · [GitHub](https://github.com/tharunS123)

I’m a computer science student at Purdue Indianapolis, based in Indianapolis, IN. I expect to graduate in May 2028. This portfolio covers Aster, Chief-of-Staff, ModelRouter and Showbiz, my research through Purdue’s Data Mine, and my work in robotics and the community.

## Development

The app uses Next.js 16 with the App Router, React 19, Tailwind CSS v4 and TypeScript. Vercel hosts the site and provides Web Analytics.

Use Node.js 20.9 or later and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [the local development server](http://localhost:3000). The portfolio runs without project-specific credentials. Run the following commands to check the code and serve a production build after stopping the development server.

```sh
npm run lint
npm run build
npm start
```

## Editorial Storm Teal

The hero and contact section use ink (`#041421`) with aqua (`#86b9b0`) contours. Research and skills share a deep teal ground (`#042630`). Case studies and the profile use paper (`#eceeed`) with deep aqua (`#2d6a63`) for legible labels and focus outlines.

Archivo sets the display type, Instrument Sans sets body copy and navigation, and JetBrains Mono sets labels. Next.js serves the Latin variable fonts locally. The font files and their licenses are in `src/app/fonts`.

## Editing the portfolio

- Update the profile, project links, case studies, experience, skills and community entries in [resume.ts](src/data/resume.ts). Each solo project includes its stack, problem, implementation, design decision, proof link and a capture from `public/projects`.
- Change the page order in [page.tsx](src/app/page.tsx) and the matching anchors in [Navbar.tsx](src/components/Navbar.tsx).
- Adjust the theme, typography and responsive layout in [globals.css](src/app/globals.css). The navigation uses a vector monogram. The standalone logo is [primary-logo.png](public/primary-logo.png).
- The three media slots in [Film.tsx](src/components/Film.tsx) currently use static posters. Hero and closing use contours. Aster pairs its onboarding screen with its insertion confirmation. Pass the optional `video` prop to each Film instance only after approval. The hero repeats, and the two lower clips play once per visit to their section. Small screens and reduced-motion users get posters.
- [Reveal.tsx](src/components/Reveal.tsx) uses a single 480 ms ease-out transition with 70 ms between grouped items. The hero enters once in 690 ms. Reduced motion keeps the content stationary.

## 📄 License

This project is licensed under the **MIT License**.

```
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
```
