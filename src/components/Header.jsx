import { useEffect, useState } from "react";
import { profile } from "../data/profile";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch (e) {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Header() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }, [theme]);

  return (
    <header className="header">
      <a className="logo" href="#">
        {profile.firstName.toLowerCase()}<span>.</span>dev
      </a>
      <nav>
        <a href="#projeler">Projeler</a>
        <a href="#hakkimda">Hakkımda</a>
        <a href="#iletisim">İletişim</a>
        <button
          className="theme-btn"
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Temayı değiştir"
        >
          {theme === "dark" ? "Aydınlık" : "Karanlık"}
        </button>
      </nav>
    </header>
  );
}