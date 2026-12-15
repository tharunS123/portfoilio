import { resumeData } from "@/data/resume";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="band bg-deep">
      <div className="shell">
        <h2>Research &amp; experience<span className="text-aqua">.</span></h2>
        <p className="label mb-8 text-aqua">The Data Mine · Purdue University</p>
        {resumeData.experience.map(({ client, role, dates, description }, index) => (
          <Reveal key={client} delay={index * 70}>
            <article className="detail-row border-aqua/30">
              <div>
                <h3>{client}</h3>
                {dates && <p className="label mt-3 text-aqua">{dates}</p>}
              </div>
              <div>
                <h4 className="mb-2 font-semibold">{role}</h4>
                <p className="text-paper/80">{description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
