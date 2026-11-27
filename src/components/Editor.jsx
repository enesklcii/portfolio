import { useEffect, useMemo, useState } from "react";
import { profile } from "../data/profile";

const skillSegments = profile.skills.slice(0, 3).flatMap((s, i) =>
  i === 0 ? [["s", `"${s}"`]] : [["", ", "], ["s", `"${s}"`]]
);

const lines = [
  [["k", "const "], ["v", profile.firstName.toLowerCase()], ["", " = {"]],
  [["", "  "], ["key", "ad"], ["", ": "], ["s", `"${profile.name}"`], ["", ","]],
  [["", "  "], ["key", "unvan"], ["", ": "], ["s", `"${profile.title}"`], ["", ","]],
  [["", "  "], ["key", "yetenekler"], ["", ": ["], ...skillSegments, ["", "],"]],
  [["", "  "], ["key", "müsait"], ["", ": "], ["k", "true"], ["", ","]],
  [["", "};"]],
  [["v", profile.firstName.toLowerCase()], ["", "."], ["key", "iletişim"], ["", "();"]],
];

export default function Editor() {
  const chars = useMemo(
    () =>
      lines.flatMap((line) => [
        ...line.flatMap(([cls, text]) => [...text].map((ch) => ({ cls, ch }))),
        { cls: "", ch: "\n" },
      ]),
    []
  );
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(chars.length);
      return;
    }
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= chars.length) { clearInterval(id); return c; }
        return c + 1;
      });
    }, 35);
    return () => clearInterval(id);
  }, [chars]);

  return (
    <div className="editor" aria-label="Kod penceresi">
      <div className="bar"><i /><i /><i /><b>{profile.firstName.toLowerCase()}.js</b></div>
      <pre>
        {chars.slice(0, count).map((c, i) => (
          <span key={i} className={c.cls}>{c.ch}</span>
        ))}
        <span className="cursor" />
      </pre>
    </div>
  );
}