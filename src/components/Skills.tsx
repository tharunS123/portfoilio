import { resumeData } from "@/data/resume";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="bg-deep pb-18 md:pb-28">
      <div className="shell">
        <h2 className="label mb-7 text-aqua">Technical skills</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {resumeData.skills.map(({ title, detail }, index) => (
            <Reveal key={title} delay={(index % 3) * 70}>
              <h3 className="border-t border-aqua/30 pt-6 font-display text-2xl font-bold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-paper/80">{detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
