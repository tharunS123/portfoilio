import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/data/resume";
import "./globals.css";

// Apple devices render SF Pro from the system stack; Inter covers the rest.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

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
      className={inter.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as running before first paint, so reveal-on-scroll only
            hides content when it can also show it again. */}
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
