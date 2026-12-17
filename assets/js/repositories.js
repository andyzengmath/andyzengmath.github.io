// Filters and live GitHub data for the code page. Without JavaScript the page
// shows the build-time snapshot from _data/repositories.yml.
(() => {
  "use strict";
  const root = document.querySelector("[data-repos]");
  if (!root) return;

  const user = root.dataset.user;
  const cards = Array.from(root.querySelectorAll("[data-repo]"));
  const groups = Array.from(root.querySelectorAll("[data-category]"));
  const chips = Array.from(root.querySelectorAll("[data-filter]"));
  const activeToggle = root.querySelector("[data-active-toggle]");
  const status = root.querySelector("[data-repo-status]");
  const DAY = 86400000;
  const ACTIVE_DAYS = 30;
  let kind = "all";
  let activeOnly = false;

  function applyFilters() {
    let shown = 0;
    for (const card of cards) {
      const kinds = card.dataset.kinds.split(" ");
      const visible = (kind === "all" || kinds.includes(kind)) && (!activeOnly || card.dataset.active === "true");
      card.hidden = !visible;
      if (visible) shown += 1;
    }
    for (const group of groups) group.hidden = !group.querySelector("[data-repo]:not([hidden])");
    const text = shown === cards.length ? `Showing all ${shown} repositories` : `Showing ${shown} of ${cards.length} repositories`;
    if (status.textContent !== text) status.textContent = text;
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      kind = chip.dataset.filter;
      for (const other of chips) other.setAttribute("aria-pressed", String(other === chip));
      applyFilters();
    });
  }
  activeToggle.addEventListener("click", () => {
    activeOnly = !activeOnly;
    activeToggle.setAttribute("aria-pressed", String(activeOnly));
    applyFilters();
  });
  root.querySelector("[data-filters]").hidden = false;

  const formatStars = (count) => (count >= 1000 ? `${(Math.round(count / 100) / 10).toString().replace(/\.0$/, "")}k` : String(count));
  const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  function ago(iso) {
    const days = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / DAY));
    if (days < 30) return relative.format(-days, "day");
    if (days < 365) return relative.format(-Math.floor(days / 30), "month");
    return relative.format(-Math.floor(days / 365), "year");
  }

  function render(data) {
    let active = 0;
    for (const card of cards) {
      const repo = data.repos[card.dataset.repo.toLowerCase()];
      if (repo) {
        const isActive = Date.now() - Date.parse(repo.pushed) <= ACTIVE_DAYS * DAY;
        card.dataset.active = String(isActive);
        card.querySelector("[data-live]").hidden = !isActive;
        const time = card.querySelector("[data-pushed]");
        time.dateTime = repo.pushed;
        time.textContent = ago(repo.pushed);
        time.title = new Date(repo.pushed).toLocaleDateString("en", { dateStyle: "medium" });
        card.querySelector("[data-stars]").textContent = formatStars(repo.stars);
        card.querySelector("[data-stars-wrap]").hidden = repo.stars < 1;
      }
      const upstream = card.dataset.upstream && data.upstreams[card.dataset.upstream.toLowerCase()];
      if (upstream !== undefined && upstream !== null) {
        card.querySelector("[data-upstream-stars]").textContent = formatStars(upstream);
      }
      if (card.dataset.active === "true") active += 1;
    }
    root.querySelector("[data-active-count]").textContent = String(active);
    applyFilters();
  }

  const cacheKey = `code-page:${user}`;
  function cached() {
    try {
      const entry = JSON.parse(localStorage.getItem(cacheKey));
      return entry && Date.now() - entry.at < 3600000 ? entry.data : null;
    } catch {
      return null;
    }
  }
  async function fetchJson(url) {
    const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);
    return response.json();
  }
  async function load() {
    const list = await fetchJson(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`);
    const data = { repos: {}, upstreams: {} };
    for (const repo of list) {
      data.repos[repo.name.toLowerCase()] = { stars: repo.stargazers_count, pushed: repo.pushed_at };
    }
    const upstreams = [...new Set(cards.map((card) => card.dataset.upstream).filter(Boolean))];
    await Promise.all(
      upstreams.map(async (name) => {
        try {
          data.upstreams[name.toLowerCase()] = (await fetchJson(`https://api.github.com/repos/${name}`)).stargazers_count;
        } catch {
          data.upstreams[name.toLowerCase()] = null;
        }
      })
    );
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), data }));
    } catch {
      // Storage can be unavailable; the page still renders the fresh data.
    }
    return data;
  }

  const fresh = cached();
  if (fresh) render(fresh);
  else
    load()
      .then(render)
      .catch(() => applyFilters());
})();
