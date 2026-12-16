import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
});

const instrumentSans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
});

const title = "Tharun Kumar Senthilkumar — Software & AI";
const description =
  "I build tools for on-device dictation, AI workflows and model routing. I study computer science at Purdue Indianapolis and graduate in May 2028.";
const image = {
  url: "/storm-teal.png",
  width: 1200,
  height: 630,
  alt: "Tharun Kumar Senthilkumar — Software & AI, Purdue Indianapolis",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfoilio-dun.vercel.app/"),
  title,
  description,
  keywords: ["Tharun Kumar Senthilkumar", "Purdue Indianapolis", "Computer Science", "Software", "AI", "Portfolio"],
  openGraph: { title, description, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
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
      className={`${archivo.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
