import { profile } from "@/data/resume";
import Reveal from "./Reveal";
import { GitHub, LinkedIn, Mail } from "./icons";
import Year from "./Year";

export default function Contact() {
  return (
    <>
      <section id="contact" className="band bg-bg-alt">
        <Reveal className="shell flex flex-col items-center text-center">
          <h2 className="t-display text-fg">Let&apos;s talk.</h2>
          <p className="t-lead mt-5 max-w-[34rem] text-pretty text-fg-2">
            {profile.status}. The fastest way to reach me is email.
          </p>

          <a href={`mailto:${profile.email}`} className="btn btn-primary mt-10">
            <Mail size={18} />
            Email me
          </a>
          <p className="t-caption mt-3 text-fg-2 select-all">{profile.email}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <GitHub size={17} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <LinkedIn size={16} />
              LinkedIn
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="bg-bg-alt">
        <div className="shell t-caption flex flex-col gap-2 border-t border-line py-6 text-fg-2 sm:flex-row sm:justify-between">
          <p>
            © <Year /> {profile.name}
          </p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </>
  );
}
