import CopyEmail from "@/components/CopyEmail";
import Ribbon from "@/components/Ribbon";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <Ribbon id="contact-ribbon" />
      <div className="wrap">
        <h2>What should Business Central be doing for you that it isn’t yet?</h2>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <CopyEmail email={profile.email} />
          <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.fiverrUrl && (
            <a className="button ghost" href={profile.fiverrUrl} target="_blank" rel="noreferrer">Fiverr</a>
          )}
          {profile.phone && (
            <a className="button ghost" href={`tel:${profile.phone.replace(/-/g, "")}`}>{profile.phone}</a>
          )}
          <a className="button ghost" href={profile.resume} download>Download resume</a>
        </div>
        <p className="colophon">
          {profile.name}. Microsoft, Dynamics 365 and Business Central are trademarks of Microsoft.
          This is a personal site and is not affiliated with Microsoft.
        </p>
      </div>
    </footer>
  );
}
