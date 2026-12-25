import { education, leadership } from "@/data/resume";
import Reveal from "./Reveal";

export default function Background() {
  return (
    <section id="background" className="band bg-bg">
      <div className="shell">
        <Reveal>
          <h2 className="t-section mb-12 text-fg md:mb-16">Background.</h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[1.75rem] bg-bg-alt p-7 sm:p-10">
            <p className="t-caption font-semibold text-fg-2">Education</p>
            <h3 className="t-title mt-2 text-fg">{education.school}</h3>
            <p className="mt-2 text-fg">{education.degree}</p>
            <p className="text-fg-2">
              {education.college} · {education.graduation}
            </p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="t-caption font-semibold text-fg-2">Relevant coursework</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {education.coursework.map((c) => (
                  <li key={c} className="t-caption rounded-full bg-card px-3 py-1.5 text-fg">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={60} className="rounded-[1.75rem] bg-bg-alt p-7 sm:p-10">
            <p className="t-caption font-semibold text-fg-2">Leadership</p>
            <ul className="mt-2 divide-y divide-line">
              {leadership.map((l) => (
                <li key={l.org} className="py-6 first:pt-2 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="t-headline text-fg">{l.title}</h3>
                    {l.dates && <span className="t-caption shrink-0 text-fg-2">{l.dates}</span>}
                  </div>
                  <p className="text-fg-2">{l.org}</p>
                  <p className="mt-3 text-[0.9375rem] leading-[1.47] text-pretty text-fg-2">{l.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
