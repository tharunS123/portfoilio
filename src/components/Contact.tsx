import { profile } from "@/data/resume";
import Reveal from "./Reveal";
import ContactNote from "./ContactNote";
import { GitHub, LinkedIn } from "./icons";
import Year from "./Year";

export default function Contact() {
  return (
    <>
      <section id="contact" className="band bg-bg-alt">
        <Reveal className="shell flex flex-col items-center text-center">
          <h2 className="t-display text-fg">Let’s talk.</h2>
          <p className="t-lead mt-5 max-w-[34rem] text-pretty text-fg-2">
            I’m looking for Summer 2027 internships and co-ops.
          </p>
        </Reveal>

        <ContactNote email={profile.email} />

        <div className="shell flex flex-col items-center text-center">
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
        </div>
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
