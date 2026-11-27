import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";
import Editor from "./Editor";

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section className="hero">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Merhaba, ben <em>{profile.firstName}</em> Kılıç.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {profile.title}. {profile.tagline}
        </motion.p>
        <motion.div
          className="btns"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a className="btn fill" href="#iletisim">Bana yazın</a>
          <a className="btn" href="#projeler">Projelere bakın</a>
        </motion.div>
      </div>

      <div className="hero-visual">
        <div className="photo">
          {photoOk ? (
            <img src={profile.photo} alt={profile.name} onError={() => setPhotoOk(false)} />
          ) : (
            <span>{profile.firstName[0]}K</span>
          )}
        </div>
        <Editor />
      </div>
    </section>
  );
}