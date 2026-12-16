import { resumeData } from "@/data/resume";
import Film from "./Film";
import { ArrowDown, ArrowUpRight, MapPin } from "./icons";

export default function Hero() {
  const { education, location, name, resume } = resumeData;
  const surnameStart = name.lastIndexOf(" ");
  return (
    <section id="hero" className="hero relative isolate flex flex-col bg-ink">
      <Film poster="/contours.webp" slot="hero" />
      <div className="shell hero-content flex grow flex-col items-start justify-center">
        <h1 className="hero-name">
          {name.slice(0, surnameStart)}
          <span className="block text-aqua">{name.slice(surnameStart)}</span>
        </h1>
        <p className="hero-intro">
          I build tools for on-device dictation, AI workflows and model routing.
        </p>
        <div className="hero-actions mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-8">
          <a className="action" href="#projects">
            Selected work <ArrowDown size={19} />
          </a>
          <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">
            Résumé (PDF) <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="shell">
        <div className="hero-meta label">
          <span className="flex items-center gap-2"><MapPin size={16} /> {location}</span>
          <span>CS at {education.institution} · {education.expectedGraduation}</span>
          <span className="text-aqua">Seeking Summer 2027 software &amp; AI internships and co-ops</span>
        </div>
      </div>
    </section>
  );
}
