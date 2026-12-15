import { resumeData } from "@/data/resume";
import Reveal from "./Reveal";

export default function About() {
  const { education, community } = resumeData;
  return (
    <section id="about" className="paper band">
      <div className="shell">
        <h2>About me<span className="text-aqua-deep">.</span></h2>
        <Reveal>
          <div className="detail-row border-ink/25">
            <div id="education">
              <h3>{education.institution}</h3>
              <p className="mt-2">{education.degree}</p>
              <p className="label mt-3 text-aqua-deep">Expected {education.expectedGraduation}</p>
            </div>
            <p className="text-xl leading-snug text-pretty md:text-2xl">
              I’m a computer science student based in Indianapolis. I like working
              on the moments when software has to explain itself. Did my words
              reach the right text field? Why did the router try another model?
              Those questions shaped Aster and ModelRouter.
            </p>
          </div>
        </Reveal>
        <h3 className="label mt-12 mb-6 text-aqua-deep">Leadership &amp; community</h3>
        {community.map(({ title, detail }, index) => (
          <Reveal key={title} delay={index * 70}>
            <div className="detail-row border-ink/25">
              <h4 className="font-display text-xl font-bold">{title}</h4>
              <p>{detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
