import { alsoListed, projectTracks, record, roleTracks } from "@/data/tracks";
import ByteRow from "./ByteRow";
import FeedIn from "./FeedIn";
import Strip from "./Strip";

const tracks = [...roleTracks, ...projectTracks];

/**
 * Skills as a punch record: a row per skill, a track per role and project, and
 * a hole where the resume says that skill was used.
 */
export default function Skills() {
  return (
    <section id="skills" className="on-chassis overflow-x-clip pb-[clamp(5rem,10vw,9rem)]">
      <div className="shell">
        <ByteRow note char="S" className="py-[clamp(1.5rem,3.5vw,3rem)]" />
        <FeedIn>
          <Strip as="h2" size="section">
            Skills
          </Strip>
        </FeedIn>

        <table className="record mt-10">
          <caption className="t-lead mb-8 max-w-[34rem] text-left">
            Eight tracks, three roles and five projects. A hole marks where each skill was used.
          </caption>
          <thead>
            <tr>
              <th className="name" scope="col">
                <span className="sr-only">Skill</span>
              </th>
              {tracks.map((t, i) => (
                <Track key={t.id} lane={i === roleTracks.length}>
                  <th scope="col">
                    <a href={`#${t.id}`} className="source link block">
                      {t.label}
                    </a>
                  </th>
                </Track>
              ))}
            </tr>
          </thead>
          {record.map(({ group, rows }) => (
            <tbody key={group}>
              <tr className="group">
                <th className="name" scope="rowgroup">
                  {group}
                </th>
                {tracks.map((t, i) => (
                  <Track key={t.id} lane={i === roleTracks.length}>
                    <td />
                  </Track>
                ))}
              </tr>
              {rows.map(({ skill, used }) => (
                <tr key={skill}>
                  <th className="name" scope="row">
                    {skill}
                  </th>
                  {tracks.map((t, i) => (
                    <Track key={t.id} lane={i === roleTracks.length}>
                      <td>
                        {used.includes(t.id) && (
                          <>
                            <i aria-hidden />
                            <span className="sr-only">Used</span>
                          </>
                        )}
                      </td>
                    </Track>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        <p className="mt-8">
          <span className="font-bold">Also:</span> {alsoListed.join(", ")}
        </p>
      </div>
    </section>
  );
}

/** Puts the feed holes between the third and fourth tracks. */
function Track({ lane, children }: { lane: boolean; children: React.ReactNode }) {
  return (
    <>
      {lane && (
        <td aria-hidden className="lane">
          <i />
        </td>
      )}
      {children}
    </>
  );
}
