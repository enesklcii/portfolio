import { profile } from "../data/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="block" id="hakkimda">
      <Reveal><h2>Kısaca ben</h2></Reveal>
      <div className="about">
        <Reveal>
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="facts">
            {profile.facts.map(([k, v]) => (
              <li key={k}><span>{k}</span><span>{v}</span></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}