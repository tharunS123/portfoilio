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

export const metadata: Metadata = {
  metadataBase: new URL("https://portfoilio-dun.vercel.app/"),
  title: "Tharun Kumar Senthilkumar — Portfolio",
  description:
    "Portfolio of Tharun Kumar Senthilkumar — Full-Stack Developer, Data Science Researcher, CS @ Purdue University",
  keywords: [
    "Tharun Kumar",
    "Purdue",
    "Computer Science",
    "Full Stack Developer",
    "Portfolio",
  ],
  openGraph: {
    title: "Tharun Kumar Senthilkumar — Portfolio",
    description:
      "Full-Stack Developer & Data Science Researcher at Purdue University",
    type: "website",
  },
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
