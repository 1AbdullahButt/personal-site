import { fallbackStats, fixes } from './site.js';

// Written daily by the profile README workflow (1AbdullahButt/1AbdullahButt).
// Read through the contents API: raw.githubusercontent.com caches for ~5 minutes, and a deploy
// hook fires right after the workflow pushes.
const STATS_JSON = 'https://api.github.com/repos/1AbdullahButt/1AbdullahButt/contents/assets/stats.json';
const QUERY = 'author:1AbdullahButt is:pr is:merged -user:1AbdullahButt -user:abdullahbutt-labs';

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'personal-site-build' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

// "fix(cli): keep the context" -> "Keep the context"
const tidy = (t) => { const x = t.replace(/^[a-z]+(\([^)]*\))?!?:\s*/i, ''); return x.charAt(0).toUpperCase() + x.slice(1); };
const plain = new Map(fixes.map((f) => [f.ref, f.text]));
const fromFixes = () =>
  fixes.map((f) => ({ ref: f.ref, url: f.url, date: f.date, title: f.text })).sort((a, b) => a.date.localeCompare(b.date));

async function readProfileStats() {
  const res = await fetch(STATS_JSON, { headers: { ...headers, Accept: 'application/vnd.github.raw+json' }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`stats.json ${res.status}`);
  const s = await res.json();
  if (!(s.merged_prs > 0) || !(s.projects > 0)) throw new Error('stats.json missing numbers');
  const latest = (s.latest_merged || [])
    .filter((p) => p.repo && p.number && p.url && p.merged_at)
    .map((p) => {
      const ref = `${p.repo}#${p.number}`;
      return { ref, url: p.url, date: p.merged_at.slice(0, 10), text: plain.get(ref) || tidy(p.title) };
    });
  return { prs: s.merged_prs, projects: s.projects, asOf: (s.updated || new Date().toISOString()).slice(0, 10), latest };
}

async function searchMergedPrs() {
  const repos = new Set();
  const items = [];
  let total = 0;
  for (let page = 1; page <= 10; page++) {
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(QUERY)}&per_page=100&page=${page}`;
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    total = data.total_count;
    for (const item of data.items) {
      repos.add(item.repository_url);
      const repo = item.repository_url.replace('https://api.github.com/repos/', '');
      items.push({ ref: `${repo}#${item.number}`, url: item.html_url, date: (item.closed_at || item.created_at).slice(0, 10), title: item.title });
    }
    if (data.items.length < 100 || page * 100 >= total) break;
  }
  if (!total) throw new Error('empty result');
  items.sort((a, b) => a.date.localeCompare(b.date));
  return { prs: total, projects: repos.size, items };
}

// Numbers and the latest fixes come from the profile's stats.json; the waveform (one bar per PR)
// comes from the GitHub search API. Each source falls back on its own, so a build never breaks.
export async function getStats() {
  const [profile, search] = await Promise.allSettled([readProfileStats(), searchMergedPrs()]);
  if (profile.status === 'rejected') console.warn(`[stats] stats.json unavailable: ${profile.reason.message}`);
  if (search.status === 'rejected') console.warn(`[stats] search unavailable: ${search.reason.message}`);
  const p = profile.status === 'fulfilled' ? profile.value : null;
  const q = search.status === 'fulfilled' ? search.value : null;
  return {
    prs: p?.prs ?? q?.prs ?? fallbackStats.prs,
    projects: p?.projects ?? q?.projects ?? fallbackStats.projects,
    asOf: p?.asOf ?? (q ? new Date().toISOString().slice(0, 10) : fallbackStats.asOf),
    live: Boolean(p || q),
    items: q?.items ?? fromFixes(),
    latest: p?.latest?.length ? p.latest : fixes,
  };
}
