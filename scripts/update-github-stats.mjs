// Generates public/data/github-stats.json from GitHub's search API (pull requests authored by USERNAME).
// No dependencies: needs Node 18+ (built-in fetch). GITHUB_TOKEN is optional but recommended (higher rate limit).
//
// The file is rewritten only when a count changes, so `generatedAt` alone never causes a commit.
// On any error the script exits non-zero and leaves the existing file untouched.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USERNAME = 'Ummehani18';
const OUTPUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/data/github-stats.json');

// Every query is limited to pull requests *authored* by USERNAME in public repositories
// (not reviewed or commented on). Closed-without-merging PRs are `is:closed is:unmerged`.
const base = `author:${USERNAME} type:pr is:public`;
const QUERIES = {
  total: base,
  merged: `${base} is:merged`,
  open: `${base} is:open`,
  closedUnmerged: `${base} is:closed is:unmerged`,
};

const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'portfolio-github-stats',
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function count(query) {
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=1`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, { headers });
    if (res.ok) {
      const body = await res.json();
      if (typeof body.total_count !== 'number') throw new Error(`No total_count for: ${query}`);
      if (body.incomplete_results) throw new Error(`Incomplete results for: ${query}`);
      return body.total_count;
    }
    // Retry only transient failures.
    if (attempt < 3 && (res.status === 429 || res.status >= 500)) {
      await new Promise((r) => setTimeout(r, attempt * 5000));
      continue;
    }
    throw new Error(`GitHub API ${res.status} for: ${query}`);
  }
}

const KEYS = ['total', 'merged', 'open', 'closedUnmerged'];

async function main() {
  // Sequential on purpose: only 4 requests, and it keeps us well under the search rate limit.
  const stats = {};
  for (const key of KEYS) stats[key] = await count(QUERIES[key]);

  const sum = stats.merged + stats.open + stats.closedUnmerged;
  if (sum !== stats.total) {
    throw new Error(
      `Inconsistent counts (merged ${stats.merged} + open ${stats.open} + closed-unmerged ${stats.closedUnmerged} = ${sum}, total ${stats.total}). Not writing.`
    );
  }

  let previous = null;
  try {
    previous = JSON.parse(await readFile(OUTPUT, 'utf8'));
  } catch {
    // first run: no file yet
  }

  const unchanged = previous && previous.username === USERNAME && KEYS.every((k) => previous[k] === stats[k]);
  if (unchanged) {
    console.log(`No change: ${JSON.stringify(stats)}`);
    return;
  }

  const next = { username: USERNAME, ...stats, generatedAt: new Date().toISOString() };
  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, JSON.stringify(next, null, 2) + '\n', 'utf8');
  console.log(`Updated: ${JSON.stringify(stats)}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
