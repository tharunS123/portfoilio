import type { Metadata, Viewport } from "next";
import { B612, B612_Mono } from "next/font/google";
import localFont from "next/font/local";
import { profile } from "@/data/resume";
import "./globals.css";

/**
 * Text: B612, drawn for the screens in Airbus cockpits and released as open
 * source. Its mono cut carries data: dates, stacks and readings.
 */
const b612 = B612({ variable: "--font-b612", weight: ["400", "700"], subsets: ["latin"], display: "swap" });
const b612Mono = B612_Mono({ variable: "--font-b612-mono", weight: "400", subsets: ["latin"], display: "swap", preload: false });

/** Headings: letters made of tape holes. Built by scripts/build-tape-font.py. */
const leaderTape = localFont({
  src: "../fonts/leader-tape.woff2",
  variable: "--font-leader-tape",
  display: "block",
  adjustFontFallback: false,
});
const leaderPlain = localFont({
  src: "../fonts/leader-plain.woff2",
  variable: "--font-leader-plain",
  display: "block",
  preload: false, // nothing above the fold uses it
  adjustFontFallback: false,
});

const description = `${profile.name}: ${profile.headline} ${profile.intro}`;

export const metadata: Metadata = {
  // The deployment GitHub lists as this repository's homepage.
  metadataBase: new URL("https://portfoilio-dun.vercel.app"),
  title: `${profile.name}`,
  description,
  keywords: [
    "Tharun Kumar Senthilkumar",
    "Purdue",
    "Computer Science",
    "AI applications",
    "RAG",
    "Swift",
    "Portfolio",
  ],
  openGraph: {
    title: profile.name,
    description: profile.headline,
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#181c20" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Next 16 no longer overrides scroll-behavior during navigation;
      // this opts back in so the anchor nav stays smooth.
      data-scroll-behavior="smooth"
      className={`${b612.variable} ${b612Mono.variable} ${leaderTape.variable} ${leaderPlain.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as running before first paint, so strips only wait off
            screen when a script can also feed them in. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
