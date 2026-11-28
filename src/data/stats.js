import { fallbackStats } from './site.js';

const QUERY = 'author:1AbdullahButt is:pr is:merged -user:1AbdullahButt -user:abdullahbutt-labs';

// Counts merged upstream PRs and distinct repos at build time.
export async function getStats() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'personal-site-build' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const repos = new Set();
    let total = 0;
    for (let page = 1; page <= 10; page++) {
      const url = `https://api.github.com/search/issues?q=${encodeURIComponent(QUERY)}&per_page=100&page=${page}`;
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const data = await res.json();
      total = data.total_count;
      for (const item of data.items) repos.add(item.repository_url);
      if (data.items.length < 100 || page * 100 >= total) break;
    }
    if (!total) throw new Error('empty result');
    return { prs: total, projects: repos.size, asOf: new Date().toISOString().slice(0, 10), live: true };
  } catch (err) {
    console.warn(`[stats] using fallback: ${err.message}`);
    return { ...fallbackStats, live: false };
  }
}
