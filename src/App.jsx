import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import { profile } from "./data/profile";

export default function App() {
  return (
    <>
      <div className="wrap">
        <Header />
        <Hero />
      </div>
      <Marquee />
      <main className="wrap">
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="footer">© 2026 {profile.name}</footer>
    </>
  );
}