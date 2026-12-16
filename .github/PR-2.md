# Editorial Storm Teal · Draft PR #2

This review covers the implementation at `8e02b7b`. It supersedes the screenshots, copy and measurements in the original [draft description](https://github.com/tharunS123/portfoilio/pull/2).

Four solo case studies now pair a real product capture with the stack, the problem, the build, one decision and a proof link. The hero includes the supplied [résumé PDF](https://github.com/tharunS123/portfoilio/blob/8e02b7b267deeed5285b4d03e5b4868715d64738/public/Resume.pdf) and one Summer 2027 availability line. Contact includes LinkedIn, email, GitHub and the PDF. The TK icons use the nav monogram.

**Review scope** — This is a draft against `master`. Higgsfield is paused at **0 credits** until reconnection, a numeric cap and individual approvals. The hero and closing use static contour posters. Aster uses real app captures. Video playback, compression and final film performance remain untested.

## Screenshots

[Desktop at 1440 × 900](https://github.com/tharunS123/portfoilio/blob/ba51dd155c2cfd3a94c4a7e11651f2b05faad47c/design/review/desktop.webp) · [Mobile at 390 × 844](https://github.com/tharunS123/portfoilio/blob/ba51dd155c2cfd3a94c4a7e11651f2b05faad47c/design/review/mobile.webp) · [1200 × 630 social card](https://github.com/tharunS123/portfoilio/blob/8e02b7b267deeed5285b4d03e5b4868715d64738/public/storm-teal.png)

Full pages from the local production build, captured in Chromium with reduced motion. Both screenshots are pinned to `ba51dd1`. The following commit removes `design/review/` from the branch tree and the PR diff.

<details>
<summary>Desktop screenshot</summary>

[![Desktop portfolio](https://github.com/tharunS123/portfoilio/blob/ba51dd155c2cfd3a94c4a7e11651f2b05faad47c/design/review/desktop.webp?raw=true)](https://github.com/tharunS123/portfoilio/blob/ba51dd155c2cfd3a94c4a7e11651f2b05faad47c/design/review/desktop.webp)

</details>

<details>
<summary>Mobile screenshot</summary>

[![Mobile portfolio](https://github.com/tharunS123/portfoilio/blob/ba51dd155c2cfd3a94c4a7e11651f2b05faad47c/design/review/mobile.webp?raw=true)](https://github.com/tharunS123/portfoilio/blob/ba51dd155c2cfd3a94c4a7e11651f2b05faad47c/design/review/mobile.webp)

</details>

### Product captures

| Project | Source and framing |
| --- | --- |
| Aster | Cropped the published dark onboarding screen above the privacy copy and paired it with the app’s published Inserted confirmation. |
| Chief-of-Staff | Cropped the published example run to the onboarding questions and operator answers. |
| ModelRouter | Captured the dashboard’s Playground in mock mode using the bundled Typed JSON example. The two attempts, timings and costs in the UI are simulated. |
| Showbiz | Captured the Movies catalog from a local production build of the app. The featured project links only to the [live demo](https://showbiz-virid-zeta.vercel.app). |

## Motion review

| Before | After | Why |
| --- | --- | --- |
| The entire hero appeared at once. | One entrance for name, introduction, actions and metadata. Each group moves 12 px and fades in over 480 ms with 70 ms between starts. The last group finishes at 690 ms. | Lead with identity and work, then make the next action clear. |
| Project links had a static rule. | A short rule draws to full width in 200 ms on fine-pointer hover or keyboard focus. | Make the proof link easy to spot and give it a clear focus state. |
| Buttons changed color on hover only. | Pressing the work CTA, contact button or menu control scales it to 0.97 with a 160 ms ease-out transition. | Give immediate feedback to pointer and touch users. |
| Only scrolling and section reveals needed reduced-motion handling. | Reduced motion also skips the hero entrance and press scale. Underlines change instantly. Hover requires a fine pointer. | Keep content readable and controls responsive without movement. |

Only explicit CSS properties transition. There is no repeating animation. The existing section reveals still run once.

## Content and implementation checks

- [x] **Aster** states that transcription runs on-device and recordings are not stored. No “no cloud”, “nothing leaves your Mac” or open-source claims, and no download counts. The release is the proof link. The [Aster documentation](https://github.com/tharunS123/Aster#what-it-does) describes checking the destination field before reporting insertion.
- [x] **Chief-of-Staff** links to the example run and describes how the coordinator verifies specialist work.
- [x] **ModelRouter** explicitly labels the demo simulated and says production deployment is pending. No production usage, savings or percentage claims. The link goes to the methodology.
- [x] **Showbiz** links only to https://showbiz-virid-zeta.vercel.app and has no GitHub repository link.
- [x] **PostgreSQL** is tied to ModelRouter’s account and usage schema. **SQLite** is tied to Showbiz’s local catalog and viewing history.
- [x] **Profile** uses Indianapolis, IN and Purdue Indianapolis, with graduation expected in May 2028. Corteva dates and volunteer hour counts are omitted. The footer year is dynamic.
- [x] **Metadata** sets `metadataBase` to `https://portfoilio-dun.vercel.app/`. Open Graph and the large Twitter card use the Storm Teal image and current Purdue Indianapolis positioning. The README links to that deployment, and the logo is renamed to `primary-logo.png`.
- [x] **Posters** have no visible placeholder labels. Verified all three slots at seven viewport widths. The 1920 × 1080 WebP hero poster is **96,074 bytes** (96.074 KB), under 100 KB.
- [x] **Motion** uses a 480 ms ease-out reveal with 70 ms stagger, reduced-motion support and fine-pointer hover styles.

## Self-hosted fonts

Only Archivo, Instrument Sans and JetBrains Mono load. At 1440 px and 390 px, Chromium requested exactly three local WOFF2 files. SHA-256 hashes of the downloaded files matched the source files below. Sizes are the WOFF2 file sizes before HTTP overhead.

| Font | Licence | Bytes |
| --- | --- | ---: |
| Archivo | [SIL Open Font License 1.1](https://github.com/tharunS123/portfoilio/blob/8e02b7b267deeed5285b4d03e5b4868715d64738/src/app/fonts/archivo-LICENSE.txt) | 34,928 |
| Instrument Sans | [SIL Open Font License 1.1](https://github.com/tharunS123/portfoilio/blob/8e02b7b267deeed5285b4d03e5b4868715d64738/src/app/fonts/instrument-sans-LICENSE.txt) | 30,092 |
| JetBrains Mono | [SIL Open Font License 1.1](https://github.com/tharunS123/portfoilio/blob/8e02b7b267deeed5285b4d03e5b4868715d64738/src/app/fonts/jetbrains-mono-LICENSE.txt) | 40,404 |
| **Total** | **Three variable fonts** | **105,424** |

## Mobile Lighthouse

| Local run | Performance | Accessibility | FCP | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 97 | 100 | 0.80 s | 2.42 s | 0 | 109 ms |
| 2 | 96 | 100 | 0.78 s | 1.30 s | 0 | 216 ms |
| 3 | 98 | 100 | 0.77 s | 2.34 s | 0 | 72 ms |
| **Median** | **97** | **100** | **0.78 s** | **2.34 s** | **0** | **109 ms** |

Three consecutive Lighthouse CLI 13.8.0 runs against the local production server using headless Chromium 156, default mobile emulation (412 × 823 CSS pixels, 1.75× device scale) and simulated throttling. Each run used a new browser profile. Next.js image caching stayed enabled. The hero poster was the LCP element in all three runs. These lab results cover the static build.

```sh
npm ci
npm run lint
npm run build
npm run start -- --hostname 0.0.0.0 --port 3000
```

With the server running, use a second terminal with Chromium and Lighthouse 13.8.0 available.

```sh
CHROME_PATH=/usr/bin/chromium lighthouse http://localhost:3000/ --only-categories=performance,accessibility --output=json --output-path=/tmp/lighthouse-review.json --chrome-flags="--headless --no-sandbox --disable-dev-shm-usage" --quiet
```

Lint, TypeScript, the production build and `git diff --check` passed. Playwright checked layout, navigation and reduced motion at 320, 390, 412, 768, 1024, 1280 and 1440 px. Additional checks verified the standard reveal and readable case studies with JavaScript disabled.

The downloaded résumé matched the supplied PDF byte for byte. Browser checks verified the social metadata, icon responses, four aligned images, a single availability label, press scale, underline draw and the reduced-motion fallback.

## Change summary

The implementation from `bb974d7` to `8e02b7b` changed 21 files with 153 insertions and 90 deletions. The full PR diff below includes this review document.

`git diff --stat origin/master...HEAD` against `35c6cc9`

```text
 .github/PR-2.md                                | 182 +++++++
 README.md                                      | 701 +------------------------
 assets/index.html                              |   2 +-
 public/Resume.pdf                              | Bin 0 -> 214334 bytes
 public/closing.webp                            | Bin 0 -> 129256 bytes
 public/contours.webp                           | Bin 0 -> 96074 bytes
 public/{primiary-logo.png => primary-logo.png} | Bin
 public/projects/aster.webp                     | Bin 0 -> 32576 bytes
 public/projects/chief-of-staff.webp            | Bin 0 -> 15828 bytes
 public/projects/modelrouter.webp               | Bin 0 -> 47880 bytes
 public/projects/showbiz.webp                   | Bin 0 -> 124680 bytes
 public/storm-teal.png                          | Bin 0 -> 623206 bytes
 src/app/apple-icon.png                         | Bin 0 -> 4298 bytes
 src/app/favicon.ico                            | Bin 25931 -> 32038 bytes
 src/app/fonts/archivo-LICENSE.txt              |  93 ++++
 src/app/fonts/archivo.woff2                    | Bin 0 -> 34928 bytes
 src/app/fonts/instrument-sans-LICENSE.txt      |  93 ++++
 src/app/fonts/instrument-sans.woff2            | Bin 0 -> 30092 bytes
 src/app/fonts/jetbrains-mono-LICENSE.txt       |  93 ++++
 src/app/fonts/jetbrains-mono.woff2             | Bin 0 -> 40404 bytes
 src/app/globals.css                            | 506 ++++++++++++------
 src/app/layout.tsx                             |  74 +--
 src/app/page.tsx                               |  16 +-
 src/components/About.tsx                       | 105 +---
 src/components/Contact.tsx                     | 125 +----
 src/components/Education.tsx                   |  48 --
 src/components/Experience.tsx                  |  65 +--
 src/components/Film.tsx                        |  87 +++
 src/components/Hero.tsx                        | 152 +-----
 src/components/Leadership.tsx                  |  66 ---
 src/components/Navbar.tsx                      | 150 ++----
 src/components/Projects.tsx                    | 113 ++--
 src/components/Reveal.tsx                      |  42 +-
 src/components/SectionHeader.tsx               |  54 --
 src/components/SectionLabel.tsx                |  25 -
 src/components/Skills.tsx                      |  56 +-
 src/components/Tag.tsx                         |  22 -
 src/components/Texture.tsx                     |  77 ---
 src/components/TypedRole.tsx                   |  75 ---
 src/components/Volunteering.tsx                |  50 --
 src/components/icons.tsx                       |  93 ----
 src/data/resume.ts                             | 174 +++---
 src/hooks/useReveal.ts                         |  28 -
 src/lib/scroll.ts                              |  31 --
 44 files changed, 1234 insertions(+), 2164 deletions(-)
```

---

## Portfolio copy review

Original copy from master at `35c6cc9` alongside the local production build. Navigation now follows Work, Experience, About and Contact.

| Section | Original | Revised |
|---|---|---|
| Hero | Hi, I’m Tharun Kumar Senthilkumar · Full-Stack Developer & Data Science Researcher at Purdue University. I build intelligent applications that bridge the gap between data and user experience. | Tharun Kumar Senthilkumar · I build tools for on-device dictation, AI workflows and model routing. |
| Metadata | West Lafayette, IN 47906 · Purdue CS ’28 · Full-Stack Dev · AI/ML Researcher | Indianapolis, IN · CS at Purdue Indianapolis · May 2028 · Seeking Summer 2027 software & AI internships and co-ops |
| Actions | View Projects · Get in Touch · GitHub | Selected work · Résumé (PDF) |
| Social preview | Tharun Kumar Senthilkumar — Portfolio · Full-Stack Developer & Data Science Researcher at Purdue University | Tharun Kumar Senthilkumar — Software & AI · I build tools for on-device dictation, AI workflows and model routing. I study computer science at Purdue Indianapolis and graduate in May 2028. |
| Featured work | Things I’ve Built — A selection of projects that showcase my passion for building meaningful software. | Selected work |
| Aster | New case study | macOS dictation · Solo build<br>Swift · macOS · Whisper<br><br>Dictating a sentence shouldn’t mean switching apps or losing your place.<br><br>I built Aster for macOS. Hold a shortcut, speak, and release to insert text at your cursor. Transcription runs on-device. Aster doesn’t store recordings.<br><br>**Design decision**<br>Some apps let Aster send text but won’t let it read the field back. I only show “Inserted” when Aster can verify the text landed.<br><br>[View release](https://github.com/tharunS123/Aster/releases/latest) |
| Chief-of-Staff | New case study | Agent orchestration · Solo build<br>Claude Code · Markdown<br><br>When several agents share a task, it’s easy to lose track of who owns each step and how to check the result.<br><br>I wrote a Claude Code skill that asks questions up front, orders tasks by dependency and gives each specialist a brief.<br><br>**Design decision**<br>I kept implementation with the specialists. The coordinator checks their work against the criteria in each brief before reporting back.<br><br>[See example run](https://github.com/tharunS123/Chief-of-Staff#example-run) |
| ModelRouter | New case study | Model routing · Solo build<br>Python · FastAPI · PostgreSQL<br><br>How do you decide when a prompt needs a more capable model?<br><br>I designed a router that tries models in order of cost and moves up when an answer fails a quality check. The current demo is simulated. Production deployment is pending.<br><br>**Design decision**<br>I built the benchmark to record every attempt, including rejected answers and the calls used to judge them. That lets me compare the full route across prompts.<br><br>[View methodology](https://github.com/tharunS123/modelrouter#live-routing-and-billing) |
| Showbiz | New case study | Film & TV discovery · Solo build<br>React · TypeScript · SQLite<br><br>I wanted one place to find a film, save it for later and remember what I’d already watched.<br><br>I built a catalog that lets you search by cast, director, country or language and keep separate watchlists and viewing histories.<br><br>**Design decision**<br>I kept collections tied to the browser so you can start without an account. A local copy survives server restarts, with the trade-off that lists stay on that browser.<br><br>[Live demo](https://showbiz-virid-zeta.vercel.app) |
| Easy Chat | A Java-based social networking application allowing users to interact with friends, create posts, and manage profiles. Uses a Client-Server architecture with Socket programming for communication. | Java socket chat |
| Signalist | Web application providing users with a personalized and insightful view of the stock market. Delivers real-time market data, personalized news, and user-specific investment insights. | Market data and news |
| Swole Leveling | A gamified fitness app inspired by Solo Leveling. Features a rep-tracking XP system, interactive body-part exercise diagram, and an API-based workout library complete with animated GIF demonstrations. | Fitness tracker built at HACKINDY |
| Experience | Where I’ve Made Impact — Real-world projects that pushed the boundaries of what I thought possible. | Research & experience · The Data Mine · Purdue University |
| Corteva Agriscience | Developed an industry-focused chatbot using LangGraph, FastAPI, React/TypeScript, and OpenAI APIs. Built a retrieval pipeline that searched internal data using vector embeddings and returned relevant context for answer generation, while leveraging OpenAI to format responses into user-friendly outputs. Contributed to both backend and frontend development to deliver a full-stack application. | I built a retrieval pipeline for a chatbot that searches internal data using vector embeddings. I connected the retrieved context to the language model and worked on the FastAPI backend and React interface. |
| Dream Center Indianapolis | Collaborated and analyzed program data for the Building Pathways to Prosperity initiative to measure its effectiveness in moving single mothers and ALICE families toward self-sufficiency. Highlighted the economic and social benefits of the program, including reduced reliance on government aid and long-term community impact. | I analyzed data from Building Pathways to Prosperity to study how the program helped single mothers and families work toward financial independence. |
| Technical skills | My Tech Stack — Technologies and tools I use to bring ideas to life. Languages, Frameworks, Cloud & Tools, Domains. | Swift & macOS — I built Aster in Swift to transcribe speech on-device and insert text at the cursor.<br><br>Agent orchestration — In Chief-of-Staff, I use Claude Code to order tasks, brief specialists and check their work.<br><br>Retrieval & routing — LangGraph and FastAPI for the Corteva chatbot. Python for ModelRouter’s benchmarks.<br><br>Interfaces — React and TypeScript for Showbiz’s search filters, title details and watchlists.<br><br>Data storage — SQLite for Showbiz’s local catalog and viewing history. PostgreSQL for ModelRouter’s account and usage schema. |
| About | Building the Future, One Line at a Time — I’m a Computer Science student at Purdue University with a passion for building impactful software that solves real-world problems. Currently working at the intersection of full-stack development and data science.<br><br>From developing AI-powered chatbots with LangGraph and OpenAI for Corteva Agriscience to analyzing social impact data for Dream Center Indianapolis, I thrive on challenges that blend technical depth with meaningful outcomes.<br><br>When I’m not coding, you’ll find me leading robotics teams, competing in hackathons, or exploring the latest in AI and web technologies. | I’m a computer science student based in Indianapolis. I like working on the moments when software has to explain itself. Did my words reach the right text field? Why did the router try another model? Those questions shaped Aster and ModelRouter. |
| Education | Academic Foundation · Purdue University, College of Science · Bachelor of Science · Computer Science · West Lafayette, IN · Expected May 2028 | Purdue Indianapolis B.S. in Computer Science EXPECTED MAY 2028 |
| Leadership & community | Led the software sub-team, programming the competition robot using WPILib and Limelight for Vision processing. Planned training and events for new team members.<br><br>Outreach events and WOW week, helping nearby teams with robot building and mock matches.<br><br>Volunteered over the course of 2 academic years supporting tech education initiatives. | FRC Team 2338 · Gear it Forward — As software captain, I led robot programming with WPILib and Limelight, trained new members and helped nearby teams prepare through mock matches.<br><br>NTHS — I volunteered with the honor society to support technology education over two school years. |
| Contact | Let’s Build Something Amazing — I’m always open to discussing new opportunities, interesting projects, or collaborations. Feel free to reach out! · Say Hello | Get in touch · Email · Résumé (PDF) · LinkedIn · GitHub |
| Footer | © 2025 Tharun Kumar Senthilkumar. Built with passion & clean code. · Open to opportunities | © 2026 Tharun Kumar Senthilkumar (year updates dynamically) |
