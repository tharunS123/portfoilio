import { experience } from "@/data/resume";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="band bg-bg">
      <div className="shell">
        <Reveal>
          <h2 className="t-section mb-4 text-fg">Experience.</h2>
          <p className="t-lead mb-12 max-w-[36rem] text-fg-2 md:mb-16">
            Research with industry and nonprofit partners through The Data Mine at Purdue.
          </p>
        </Reveal>

        <ol className="border-t border-line">
          {experience.map((role, i) => (
            <Reveal
              as="li"
              key={role.org}
              delay={i * 60}
              className="grid gap-x-12 gap-y-3 border-b border-line py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:py-12"
            >
              <div>
                <p className="t-caption font-medium text-fg">{role.dates}</p>
                <p className="t-caption mt-1 text-fg-2">{role.via}</p>
              </div>
              <div className="max-w-[46rem]">
                <h3 className="t-headline text-fg">{role.org}</h3>
                <p className="mt-0.5 text-fg-2">{role.title}</p>
                <ul className="mt-5 space-y-3">
                  {role.points.map((p) => (
                    <li key={p} className="relative pl-5 text-pretty text-fg before:absolute before:top-[0.68em] before:left-0 before:size-[5px] before:rounded-full before:bg-fg-2 before:content-['']">
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="t-caption mt-5 text-fg-2">
                  <span className="sr-only">Built with: </span>
                  {role.stack.join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
