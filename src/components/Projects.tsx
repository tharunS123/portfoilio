import { resumeData } from "@/data/resume";
import Film from "./Film";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./icons";

export default function Projects() {
  return (
    <section id="projects" className="paper band">
      <div className="shell">
        <h2>Selected work<span className="text-aqua-deep">.</span></h2>
        {resumeData.projects.map((project, index) => (
          <Reveal key={project.name} delay={(index % 2) * 70}>
            <article className={index === 0 ? "case flagship" : "case"}>
              <header>
                <p className="label text-aqua-deep">{project.category}</p>
                <h3>{project.name}</h3>
              </header>
              <div className="case-story">
                <p>{project.problem}</p>
                <p>{project.build}</p>
              </div>
              <div className="case-decision">
                <h4 className="label text-aqua-deep">Design decision</h4>
                <p>{project.decision}</p>
              </div>
              <a
                href={project.url}
                aria-label={`${project.proof} for ${project.name}`}
                className="text-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.proof} <ArrowUpRight size={17} />
              </a>
              {index === 0 && <Film slot="aster" />}
            </article>
          </Reveal>
        ))}
        <div className="earlier grid gap-6 border-t border-ink/25 pt-9 sm:grid-cols-3 lg:grid-cols-4">
          <h3 className="label text-aqua-deep sm:col-span-3 lg:col-span-1">Earlier work</h3>
          {resumeData.earlier.map(({ name, url, detail }) => (
            <div key={name}>
              {url ? (
                <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
                  {name} <ArrowUpRight size={15} />
                </a>
              ) : (
                <p className="font-semibold">{name}</p>
              )}
              <p className="mt-1 text-sm text-ink/75">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
