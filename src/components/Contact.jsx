import { useState } from "react";
import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyMail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <Reveal>
      <section className="contact" id="iletisim">
        <h2>Birlikte bir şey yapalım.</h2>
        <p>Proje, iş birliği ya da sadece bir soru için yazabilirsiniz. En kısa sürede dönerim.</p>
        <div className="btns">
          <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn" href={`tel:${profile.phoneLink}`}>{profile.phoneDisplay}</a>
          <a className="btn dark" href={`https://wa.me/${profile.whatsapp}?text=Merhaba%20${profile.firstName}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <button className="btn" type="button" onClick={copyMail}>
            {copied ? "Kopyalandı" : "E-postayı kopyala"}
          </button>
        </div>
      </section>
    </Reveal>
  );
}