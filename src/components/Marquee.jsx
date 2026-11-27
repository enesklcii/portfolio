import { profile } from "../data/profile";

export default function Marquee() {
  const items = [...profile.skills, ...profile.skills];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {items.map((s, i) => <span key={i}>{s}</span>)}
      </div>
    </div>
  );
}