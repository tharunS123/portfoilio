import { resumeData } from "@/data/resume";
import Film from "./Film";
import { ArrowUpRight, GitHub } from "./icons";

export default function Contact() {
  const { email, github, name } = resumeData;
  return (
    <section id="contact" className="relative isolate bg-ink">
      <Film slot="closing" />
      <div className="shell">
        <div className="py-24 md:py-36">
          <p className="label mb-7 max-w-lg text-aqua">
            Seeking Summer 2027 software &amp; AI internships and co-ops
          </p>
          <h2>Get in touch<span className="text-aqua">.</span></h2>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
            <a href={`mailto:${email}`} className="text-link">
              {email} <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
              <GitHub size={18} /> GitHub <ArrowUpRight size={15} />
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
