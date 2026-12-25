import Image, { type StaticImageData } from "next/image";
import { featuredProjects, moreProjects, type Project } from "@/data/resume";
import Reveal from "./Reveal";
import { ArrowUpRight, Chevron } from "./icons";
import asterLight from "@/assets/projects/aster-light.webp";
import asterDark from "@/assets/projects/aster-dark.webp";
import pillLight from "@/assets/projects/aster-pill-light.webp";
import pillDark from "@/assets/projects/aster-pill-dark.webp";
import chiefOfStaff from "@/assets/projects/chief-of-staff.webp";
import signalist from "@/assets/projects/signalist.webp";

const [aster, cos, signal] = featuredProjects;

/** A screenshot that swaps with the system appearance. */
function Themed({
  light,
  dark,
  alt,
  sizes,
  className = "",
}: {
  light: StaticImageData;
  dark: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <>
      <Image src={light} alt={alt} sizes={sizes} placeholder="blur" className={`dark:hidden ${className}`} />
      <Image src={dark} alt={alt} sizes={sizes} placeholder="blur" className={`hidden dark:block ${className}`} />
    </>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
          {l.label}
          <Chevron />
        </a>
      ))}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <p className="t-caption text-fg-2">
      <span className="sr-only">Built with: </span>
      {items.join(" · ")}
    </p>
  );
}

function Eyebrow({ project }: { project: Project }) {
  return (
    <p className="t-caption mb-2 font-semibold text-fg-2">
      {project.name}
      <span className="font-normal"> · {project.date}</span>
    </p>
  );
}

export default function Work() {
  return (
    <section id="work" className="band bg-bg-alt">
      <div className="shell">
        <Reveal>
          <h2 className="t-section mb-4 text-fg">Selected work.</h2>
          <p className="t-lead mb-12 max-w-[36rem] text-fg-2 md:mb-16">
            Recent projects, from an on-device Mac app to a Claude Code skill.
          </p>
        </Reveal>

        {/* Aster: the flagship, full width */}
        <Reveal as="article" className="card grid gap-10 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-14">
          <div className="flex flex-col">
            <Eyebrow project={aster} />
            <h3 className="t-title text-fg">{aster.tagline}</h3>
            <p className="mt-4 text-pretty text-fg-2">{aster.summary}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6">
              {aster.stats?.map((s) => (
                // Label follows the figure visually; dt still comes first for screen readers.
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="t-caption mt-1.5 text-fg-2">{s.label}</dt>
                  <dd className="text-[1.75rem] font-semibold leading-none tracking-[-0.025em] text-fg">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 space-y-3 border-t border-line pt-6 text-[0.9375rem] leading-[1.47] text-fg-2">
              {aster.points.map((p) => (
                <li key={p} className="text-pretty">{p}</li>
              ))}
            </ul>

            <div className="mt-auto space-y-4 pt-8">
              <Stack items={aster.stack} />
              <ProjectLinks project={aster} />
            </div>
          </div>

          <div className="flex flex-col justify-center gap-5">
            <div className="shot">
              <Themed
                light={asterLight}
                dark={asterDark}
                alt="Aster's welcome screen: “Speak. It's written.”, with a note that recognition runs on the Mac."
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="mx-auto w-[88%] max-w-[26rem] overflow-hidden rounded-full">
              <Themed
                light={pillLight}
                dark={pillDark}
                alt="Aster's floating status pill showing dictated text marked as inserted."
                sizes="420px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Reveal>

        {/* Two smaller features */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal as="article" delay={60} className="card flex flex-col">
            <div className="p-7 pb-0 sm:p-10 sm:pb-0">
              <Eyebrow project={cos} />
              <h3 className="t-title text-fg">{cos.tagline}</h3>
              <p className="mt-4 text-pretty text-fg-2">{cos.summary}</p>
              <ul className="mt-5 space-y-3 text-[0.9375rem] leading-[1.47] text-fg-2">
                {cos.points.map((p) => (
                  <li key={p} className="text-pretty">{p}</li>
                ))}
              </ul>
              <div className="mt-6 space-y-4">
                <Stack items={cos.stack} />
                <ProjectLinks project={cos} />
              </div>
            </div>
            <div className="mt-auto px-7 pt-10 sm:px-10">
              <div className="relative h-64 overflow-hidden rounded-t-[0.875rem] shadow-[0_0_0_1px_var(--line)]">
                <Image
                  src={chiefOfStaff}
                  alt="An example /chief-of-staff run: the coordinator asks one batch of questions, then sets project defaults."
                  sizes="(min-width: 1024px) 480px, 100vw"
                  placeholder="blur"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </Reveal>

          <Reveal as="article" delay={120} className="card flex flex-col">
            <div className="p-7 pb-0 sm:p-10 sm:pb-0">
              <Eyebrow project={signal} />
              <h3 className="t-title text-fg">{signal.tagline}</h3>
              <p className="mt-4 text-pretty text-fg-2">{signal.summary}</p>
              <div className="mt-6 space-y-4">
                <Stack items={signal.stack} />
                <ProjectLinks project={signal} />
              </div>
            </div>
            <div className="mt-auto pt-10 pl-7 sm:pl-10">
              <div className="overflow-hidden rounded-tl-[0.875rem] shadow-[0_0_0_1px_var(--line)]">
                <Image
                  src={signalist}
                  alt="Signalist's dashboard: a market summary chart and a watchlist of stocks."
                  sizes="(min-width: 1024px) 520px, 100vw"
                  placeholder="blur"
                  className="h-auto w-[135%] max-w-none"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Earlier projects, compact */}
        <Reveal className="mt-16">
          <h3 className="t-headline mb-5 text-fg">Earlier projects</h3>
          <ul className="grid gap-6 md:grid-cols-2">
            {moreProjects.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card flex h-full flex-col p-7 no-underline transition-transform duration-200 active:scale-[0.99] sm:p-8"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="t-headline text-fg">{p.name}</span>
                    <span className="t-caption shrink-0 text-fg-2">{p.date}</span>
                  </div>
                  <span className="t-caption mt-1 text-fg-2">{p.tagline}</span>
                  <span className="mt-4 text-[0.9375rem] leading-[1.47] text-pretty text-fg-2">{p.summary}</span>
                  <span className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="t-caption text-fg-2">{p.stack.join(" · ")}</span>
                    <span className="flex items-center gap-1 text-[0.9375rem] text-accent">
                      GitHub
                      <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
