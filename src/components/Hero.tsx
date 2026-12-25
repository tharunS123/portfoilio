import { profile } from "@/data/resume";
import HeroTape from "./HeroTape";
import { Chevron } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-bg pt-[clamp(7rem,12vw,9rem)] pb-[17rem] md:pb-[clamp(17rem,23vw,38rem)]">
      <HeroTape text={profile.headline} />
      {/* Above the tape, but only the text and links catch the pointer. */}
      <div className="shell hero-copy pointer-events-none relative flex flex-col items-center text-center *:pointer-events-auto">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-bg-alt px-3.5 py-1.5 t-caption font-medium text-fg-2">
          <span aria-hidden className="size-1.5 rounded-full bg-[#30d158]" />
          {profile.status}
        </p>

        <p className="t-headline mb-3 text-fg-2">{profile.name}</p>

        <h1 className="t-display max-w-[20ch] text-balance text-fg">{profile.headline}</h1>

        <p className="t-lead mt-6 max-w-[40rem] text-pretty text-fg-2">{profile.intro}</p>

        <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
          <a href="#work" className="btn btn-primary">
            See my work
          </a>
          <a href="#contact" className="link text-[1.0625rem]">
            Get in touch
            <Chevron />
          </a>
        </div>
      </div>
    </section>
  );
}
