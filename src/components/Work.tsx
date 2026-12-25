import Image from "next/image";
import type { ReactNode } from "react";
import { featuredProjects, moreProjects, type Project } from "@/data/resume";
import { specialists } from "@/data/tracks";
import chiefOfStaff from "@/assets/projects/chief-of-staff.webp";
import signalist from "@/assets/projects/signalist.webp";
import AsterProject from "./AsterProject";
import ByteRow from "./ByteRow";
import ChiefTape from "./ChiefTape";
import FeedIn from "./FeedIn";
import SignalistTape from "./SignalistTape";
import Strip from "./Strip";

const [aster, cos, signal] = featuredProjects;

function Links({ project }: { project: Project }) {
  return project.links.map((l) => (
    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
      {l.label}
      <span className="sr-only"> ({project.name})</span>
    </a>
  ));
}

function Details({ project, children }: { project: Project; children?: ReactNode }) {
  return (
    <>
      <p className="quiet">{project.date}</p>
      <p className="t-strong mt-1">{project.tagline}</p>
      <p className="mt-4 text-pretty">{project.summary}</p>
      {children}
      {project.points.length > 0 && (
        <ul className="holes t-small quiet mt-7 space-y-3">
          {project.points.map((p) => (
            <li key={p} className="text-pretty">
              {p}
            </li>
          ))}
        </ul>
      )}
      <p className="t-small mt-7">
        <span className="sr-only">Built with: </span>
        {project.stack.join(", ")}
      </p>
      <p className="mt-5">
        <Links project={project} />
      </p>
    </>
  );
}

export default function Work() {
  return (
    <section id="work" className="on-bench overflow-x-clip pb-[clamp(5rem,10vw,9rem)]">
      <div className="shell">
        <ByteRow char="W" className="py-[clamp(1.5rem,3.5vw,3rem)]" />
        <FeedIn>
          <Strip as="h2" size="section">
            Selected work
          </Strip>
        </FeedIn>
        <div className="tracks mt-8">
          <p className="b t-lead max-w-[34rem]">Recent projects, from an on-device Mac app to a Claude Code skill.</p>
        </div>
      </div>

      <article id="aster" className="mt-14">
        <AsterProject name={aster.name}>
          <Details project={aster}>
            <dl className="ledger mt-7 space-y-1">
              {aster.stats?.map((s) => (
                <div key={s.label}>
                  <dt className="max-w-[60%]">{s.label}</dt>
                  <dd className="leader">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Details>
        </AsterProject>
      </article>

      <article id="chief-of-staff" className="mt-24">
        <ChiefTape name={cos.name} specialists={specialists} />
        <div className="shell mt-10">
          <div className="tracks gap-y-10">
            <div className="a">
              <Details project={cos} />
            </div>
            {/* The transcript is dark in its own repository; here it is printed on the tape. */}
            <div className="b on-reverse max-w-[32rem]">
              <Image
                src={chiefOfStaff}
                alt="An example /chief-of-staff run: the coordinator asks one batch of questions, then sets project defaults."
                sizes="(min-width: 1024px) 760px, 100vw"
                className="h-auto w-full mix-blend-multiply contrast-125 grayscale invert"
              />
            </div>
          </div>
        </div>
      </article>

      <article id="signalist" className="mt-24">
        <SignalistTape name={signal.name} text={signal.tagline} />
        <div className="shell mt-6">
          <div className="tracks gap-y-10">
            <div className="a">
              <Details project={signal} />
            </div>
            <div className="b">
              <Image
                src={signalist}
                alt="Signalist's dashboard: a market summary chart and a watchlist of stocks."
                sizes="(min-width: 1024px) 760px, 100vw"
                placeholder="blur"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </article>

      {/* No screenshots exist for these two, so their names carry them. */}
      <div className="shell mt-28">
        <h3 className="t-strong">Earlier projects</h3>
        <ul className="mt-7 space-y-12">
          {moreProjects.map((p, i) => (
            <li key={p.slug} id={p.slug} className={i % 2 ? "" : "reverse"}>
              <FeedIn>
                <Strip size="entry">{p.name}</Strip>
              </FeedIn>
              <div className="tracks mt-4 gap-y-3">
                <div className="a">
                  <p className="font-bold">{p.tagline}</p>
                  <p className="quiet">{p.date}</p>
                </div>
                <div className="b">
                  <p className="max-w-[40rem] text-pretty">{p.summary}</p>
                  <p className="t-small quiet mt-3">
                    <span className="sr-only">Built with: </span>
                    {p.stack.join(", ")}
                  </p>
                  <p className="mt-3">
                    <Links project={p} />
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
