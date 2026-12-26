import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import { Analytics } from "@vercel/analytics/next";

/** Proof of work first: projects, then experience, then the rest. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Background />
        <Contact />
      </main>
      <Analytics />
    </>
  );
}
