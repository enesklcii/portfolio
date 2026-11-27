import { useEffect, useState } from "react";

export function useGithubRepos(username, limit = 6) {
  const [state, setState] = useState({ repos: [], loading: true, error: false });

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`)
      .then((r) => {
        if (!r.ok) throw new Error("GitHub isteği başarısız");
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const repos = data
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
          .slice(0, limit);
        setState({ repos, loading: false, error: false });
      })
      .catch(() => {
        if (!cancelled) setState({ repos: [], loading: false, error: true });
      });
    return () => { cancelled = true; };
  }, [username, limit]);

  return state;
}