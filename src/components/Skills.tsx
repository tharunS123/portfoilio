import { skills } from "@/data/resume";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="band bg-bg-alt">
      <div className="shell">
        <Reveal>
          <h2 className="t-section mb-12 text-fg md:mb-16">Skills.</h2>
        </Reveal>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 60} className="rule relative">
              <h3 className="t-headline pt-5 text-fg">{group.group}</h3>
              <ul className="mt-4 space-y-2 text-fg-2">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
