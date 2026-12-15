import { resumeData } from "@/data/resume";
import Film from "./Film";
import { ArrowDown, ArrowUpRight, GitHub, MapPin } from "./icons";

export default function Hero() {
  const { education, github, location, name } = resumeData;
  const surnameStart = name.lastIndexOf(" ");
  return (
    <section id="hero" className="hero relative isolate flex flex-col bg-ink">
      <Film slot="hero" />
      <div className="shell hero-content flex grow flex-col items-start justify-center">
        <div className="label flex items-center gap-2.5 text-aqua">
          <MapPin size={16} /> {location}
        </div>
        <h1 className="hero-name">
          {name.slice(0, surnameStart)}
          <span className="block text-aqua">{name.slice(surnameStart)}</span>
        </h1>
        <p className="hero-intro">
          I build tools for on-device dictation, AI workflows and model routing.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-8">
          <a className="action" href="#projects">
            Selected work <ArrowDown size={19} />
          </a>
          <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
            <GitHub size={19} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="shell">
        <div className="hero-meta label">
          <span>CS at {education.institution}</span>
          <span>Graduating {education.expectedGraduation}</span>
        </div>
      </div>
    </section>
  );
}
