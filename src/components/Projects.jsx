import { profile } from "../data/profile";
import { useGithubRepos } from "../hooks/useGithubRepos";
import Reveal from "./Reveal";

export default function Projects() {
  const { repos, loading, error } = useGithubRepos(profile.github, 6);

  return (
    <section className="block" id="projeler">
      <Reveal><h2>Seçili işler</h2></Reveal>

      {loading && <p className="muted">Projeler GitHub'dan yükleniyor...</p>}
      {error && (
        <p className="muted">
          Projeler şu an yüklenemedi. Tüm işlere{" "}
          <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer">GitHub profilinden</a>{" "}
          ulaşabilirsiniz.
        </p>
      )}
      {!loading && !error && repos.length === 0 && (
        <p className="muted">Henüz herkese açık proje yok.</p>
      )}

      <div className="cards">
        {repos.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.06}>
            <a className="card" href={r.html_url} target="_blank" rel="noopener noreferrer">
              <h3>{r.name}</h3>
              <p>{r.description || "Açıklama eklenmemiş."}</p>
              <div className="tags">
                {r.language && <span>{r.language}</span>}
                {r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <a className="more" href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer">
          Tüm projeleri GitHub'da gör
        </a>
      </Reveal>
    </section>
  );
}