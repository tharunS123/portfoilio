import { profile } from "@/data/resume";
import ByteRow from "./ByteRow";
import ContactNote from "./ContactNote";
import FeedIn from "./FeedIn";
import Strip from "./Strip";
import Year from "./Year";

export default function Contact() {
  return (
    <>
      <section id="contact" className="on-chassis overflow-x-clip pb-[clamp(4rem,8vw,7rem)]">
        <div className="shell">
          <ByteRow note char="C" className="py-[clamp(1.5rem,3.5vw,3rem)]" />
          <FeedIn>
            <Strip as="h2" size="hero">
              Let’s talk
            </Strip>
          </FeedIn>
        </div>

        <ContactNote email={profile.email}>
          <p className="t-lead">I’m looking for Summer 2027 internships and co-ops.</p>
          <p className="mt-5 text-[clamp(0.875rem,4.5vw,1.0625rem)] select-all">{profile.email}</p>
          <ul className="mt-3 flex gap-6">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                LinkedIn
              </a>
            </li>
          </ul>
        </ContactNote>
      </section>

      <footer className="bg-chassis-deep text-legend-2">
        <div className="shell t-small flex flex-col gap-1 py-6 sm:flex-row sm:justify-between">
          <p>
            © <Year /> {profile.name}
          </p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </>
  );
}
