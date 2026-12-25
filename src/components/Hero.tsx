import { profile } from "@/data/resume";
import HeroTape from "./HeroTape";
import Strip from "./Strip";
import Tag from "./Tag";

/** The headline over three strips: broken so the longest word gets its own. */
const words = profile.headline.replace(/\.$/, "").split(" ");
const lines = [words.slice(0, 3), words.slice(3, 4), words.slice(4)].map((line) => line.join(" "));

export default function Hero() {
  return (
    <section id="top" className="on-bench overflow-x-clip pt-[clamp(1.25rem,3.5vw,2.75rem)]">
      <div className="shell">
        <h1 className="space-y-[clamp(0.375rem,0.9vw,0.75rem)]">
          {lines.map((line, i) => (
            <span
              key={line}
              className={`hero-strip block ${i === 2 ? "reverse" : ""}`}
              style={{ "--n": i } as React.CSSProperties}
            >
              <Strip size="hero">{line}</Strip>{" "}
            </span>
          ))}
        </h1>

        <div className="tracks relative z-10 mt-[clamp(1.75rem,3.5vw,3rem)] gap-y-7">
          <div className="a">
            <p className="t-strong">{profile.name}</p>
            <p className="quiet mt-2 max-w-[24rem]">{profile.status}</p>
          </div>
          <div className="b">
            <p className="t-lead max-w-[42rem] text-pretty">{profile.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Tag href="#work" label="See my work" />
              <a href="#contact" className="link">
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
      <HeroTape text={profile.headline} />
    </section>
  );
}
