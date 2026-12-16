import { resumeData } from "@/data/resume";
import Film from "./Film";
import { ArrowUpRight, GitHub } from "./icons";

export default function Contact() {
  const { email, github, linkedin, name, resume } = resumeData;
  return (
    <section id="contact" className="relative isolate bg-ink">
      <Film poster="/closing.webp" slot="closing" />
      <div className="shell">
        <div className="py-24 md:py-36">
          <h2>Get in touch<span className="text-aqua">.</span></h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:gap-x-10">
            <a href={`mailto:${email}`} className="text-link">
              {email} <ArrowUpRight size={17} />
            </a>
            <a href={resume} className="text-link" target="_blank" rel="noopener noreferrer">
              Résumé (PDF) <ArrowUpRight size={15} />
            </a>
            <a href={linkedin} className="text-link" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={15} />
            </a>
            <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
              <GitHub size={18} className="hidden sm:block" /> GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <footer className="border-t border-aqua/30 py-7 text-sm text-paper/80">
          © {new Date().getFullYear()} {name}
        </footer>
      </div>
    </section>
  );
}
