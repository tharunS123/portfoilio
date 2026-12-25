import { experience } from "@/data/resume";
import { slug } from "@/data/tracks";
import ByteRow from "./ByteRow";

/** Printed on the tape itself: the feed holes run down the page beside it. */
export default function Experience() {
  return (
    <section id="experience" className="on-metal">
      <div className="shell">
        <div className="tracks gap-y-0 pb-[clamp(4rem,8vw,7rem)]">
          <span aria-hidden className="feed-lane" />
          <ByteRow note char="E" className="col-span-full py-[clamp(1.5rem,3.5vw,3rem)] max-lg:invisible" />
          <h2 className="leader size-section b">Experience</h2>
          <p className="b t-lead mt-5 max-w-[34rem]">
            Research with industry and nonprofit partners through The Data Mine at Purdue.
          </p>

          {experience.map((role) => (
            <article key={role.org} id={slug(role.org)} className="tracks-row mt-14 lg:mt-20">
              <div aria-hidden className="perforation col-span-full mb-9 max-lg:hidden" />
              <div className="a">
                <h3 className="leader size-entry text-balance">{role.org}</h3>
                <p className="t-data mt-4 font-bold">{role.dates}</p>
                <p className="quiet">{role.via}</p>
              </div>
              <div className="b mt-6 max-w-[42rem] lg:mt-0">
                <p className="t-strong">{role.title}</p>
                <ul className="holes mt-5 space-y-4">
                  {role.points.map((p) => (
                    <li key={p} className="text-pretty">
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="t-data quiet mt-6">
                  <span className="sr-only">Built with: </span>
                  {role.stack.join(", ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
