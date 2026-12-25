import type { Metadata, Viewport } from "next";
import { Besley } from "next/font/google";
import localFont from "next/font/local";
import { profile } from "@/data/resume";
import "./globals.css";

/**
 * Text: Besley, a Clarendon. The original was registered in 1845, a year before
 * punched tape first sent telegrams, and its round terminals are the shape a
 * punch leaves.
 */
const besley = Besley({ variable: "--font-besley", subsets: ["latin"], display: "swap" });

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

export const viewport: Viewport = { themeColor: "#083529" };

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
      className={`${besley.variable} ${leaderTape.variable} ${leaderPlain.variable}`}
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
