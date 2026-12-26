import { projectSources, roleSources, skillTapes } from "@/data/tracks";
import ByteRow from "./ByteRow";
import FeedIn from "./FeedIn";
import Strip from "./Strip";

const banks = [
  { label: "Roles", sources: roleSources },
  { label: "Projects", sources: projectSources },
];
const sources = banks.flatMap((b) => b.sources);
const START = projectSources[0].id;

const skillsFrom = (id: string) => skillTapes.flatMap((t) => t.items).filter((s) => s.used.includes(id));

/** One rule per switch, so the panel works without a script. */
const lighting = sources
  .map(
    ({ id }) =>
      `.panel:has(#from-${id}:checked) [data-used~="${id}"]{background-color:var(--signal)}` +
      `.panel:has(#from-${id}:checked) [data-from="${id}"]{display:block}`
  )
  .join("");

/**
 * Skills on four tapes, one per group, beside a bank of switches: choosing a
 * role or project lights the skills it used. The switches are plain radio
 * buttons and the lighting is CSS.
 */
export default function Skills() {
  return (
    <section id="skills" className="on-chassis overflow-x-clip pb-[clamp(5rem,10vw,9rem)]">
      <style href="skills-lighting" precedence="default">
        {lighting}
      </style>
      <div className="shell">
        <ByteRow note char="S" className="py-[clamp(1.5rem,3.5vw,3rem)]" />
        <FeedIn>
          <Strip as="h2" size="section">
            Skills
          </Strip>
        </FeedIn>

        <div className="panel tracks mt-10 gap-y-10">
          <fieldset className="a min-w-0">
            <legend className="t-lead max-w-[22rem]">Pick a role or project to light up the skills it used.</legend>
            {banks.map((bank) => (
              <div key={bank.label} role="group" aria-label={bank.label} className="mt-6">
                <p aria-hidden className="t-data quiet">
                  {bank.label}
                </p>
                <div className="flex flex-wrap gap-x-6 lg:flex-col lg:items-start">
                  {bank.sources.map(({ id, label }) => (
                    <label key={id} className="choice">
                      <input
                        type="radio"
                        name="skills-from"
                        id={`from-${id}`}
                        value={id}
                        defaultChecked={id === START}
                        aria-describedby={`lit-${id}`}
                        className="sr-only"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>
            ))}
            {sources.map(({ id, label }) => (
              <p key={id} data-from={id} className="reading mt-6">
                <span id={`lit-${id}`} className="sr-only">
                  Skills used: {skillsFrom(id).map((s) => s.name).join(", ")}.
                </span>
                <a href={`#${id}`} className="link">
                  Go to {label}
                </a>
              </p>
            ))}
          </fieldset>

          <div className="b space-y-7">
            {skillTapes.map(({ group, items }) => (
              <div key={group}>
                <h3 className="t-data quiet">{group}</h3>
                <ul className="skill-tape mt-2">
                  {items.map(({ name, used }) => (
                    <li key={name} data-used={used.join(" ") || undefined}>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
