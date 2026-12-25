import { education, leadership } from "@/data/resume";
import ByteRow from "./ByteRow";

/** Printed on the tape, like Experience. */
export default function Background() {
  return (
    <section id="background" className="on-metal">
      <div className="shell">
        <div className="tracks pb-[clamp(4rem,8vw,7rem)]">
          <span aria-hidden className="feed-lane" />
          <ByteRow note char="B" className="col-span-full py-[clamp(1.5rem,3.5vw,3rem)] max-lg:invisible" />
          <h2 className="leader size-section b">Background</h2>

          <div className="a mt-12 lg:mt-20">
            <h3 className="leader size-entry">{education.school}</h3>
            <p className="t-strong mt-4">{education.degree}</p>
            <p className="mt-2">{education.college}</p>
            <p className="t-data mt-2 font-bold">{education.graduation}</p>
          </div>
          <div className="b mt-10 lg:mt-20">
            <h4 className="font-bold">Relevant coursework</h4>
            <ul className="t-lead mt-2">
              {education.coursework.map((c) => (
                <li key={c}>
                  {c}
                  <div aria-hidden className="perforation my-1.5" />
                </li>
              ))}
            </ul>
          </div>

          {leadership.map((l) => (
            <article key={l.org} className="tracks-row mt-14 lg:mt-20">
              <div className="a">
                <h3 className="leader size-entry text-balance">{l.title}</h3>
                {l.dates && <p className="t-data mt-4 font-bold">{l.dates}</p>}
              </div>
              <div className="b mt-5 max-w-[42rem] lg:mt-0">
                <p className="t-strong">{l.org}</p>
                <p className="mt-3 text-pretty">{l.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
