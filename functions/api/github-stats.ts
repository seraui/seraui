/**
 * Cloudflare Pages Function, served at /api/github-stats.
 * The only server code in this project. See docs/adr/0002-github-stats-function.md.
 */
import {
  fallbackGitHubStats,
  type GitHubStats,
} from "../../src/constants/github-stats";

type Context = {
  request: Request;
  /** `GITHUB_TOKEN` is an optional read-only token that raises the rate limit. */
  env: { GITHUB_TOKEN?: string };
  waitUntil: (promise: Promise<unknown>) => void;
};

const REPO = "https://api.github.com/repos/seraui/seraui";
const ONE_HOUR = 3600;
const FIVE_MINUTES = 300;

async function fetchStats(token?: string): Promise<GitHubStats> {
  const init = {
    headers: {
      Accept: "application/vnd.github+json",
      // GitHub rejects requests without a User-Agent.
      "User-Agent": "github-stats-function",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(5000),
  };
  const [repo, contributors] = await Promise.all([
    fetch(REPO, init),
    fetch(`${REPO}/contributors?per_page=1`, init),
  ]);
  if (!repo.ok || !contributors.ok) {
    throw new Error(`GitHub answered ${repo.status} and ${contributors.status}`);
  }

  const { stargazers_count: stars } = (await repo.json()) as {
    stargazers_count?: unknown;
  };
  // One contributor per page, so the number of the last page is the total.
  const lastPage = contributors.headers
    .get("link")
    ?.match(/[?&]page=(\d+)>; rel="last"/)?.[1];
  if (typeof stars !== "number" || !lastPage) {
    throw new Error("GitHub sent an unexpected answer");
  }
  return { stars, contributors: Number(lastPage) };
}

export async function onRequestGet({ request, env, waitUntil }: Context) {
  const cache = (caches as unknown as { default: Cache }).default;
  // Without the query string, so extra parameters cannot skip the cache.
  const url = new URL(request.url);
  const cacheKey = new Request(`${url.origin}${url.pathname}`);

  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  let stats = fallbackGitHubStats;
  let maxAge = FIVE_MINUTES;
  try {
    stats = await fetchStats(env.GITHUB_TOKEN);
    maxAge = ONE_HOUR;
  } catch (error) {
    // Keep the saved numbers for a few minutes, so a failing GitHub is not asked again on every visit.
    console.error("Could not load the GitHub numbers:", error);
  }

  const response = Response.json(stats, {
    headers: { "Cache-Control": `public, max-age=${maxAge}` },
  });
  waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
