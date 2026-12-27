# 0002: One Cloudflare Function for GitHub Stats

- **Status**: Accepted
- **Date**: 2026-12-24

## Context

The homepage and header show GitHub numbers (stars, contributors). Before this, each visitor's browser called the GitHub API, which is rate limited, and the header showed "0" when it failed. The site is a static export on Cloudflare Pages, so Next.js ISR is not available.

## Decision

Add a single Cloudflare Pages Function that fetches the numbers from GitHub and caches them for 1 hour. Pages render with saved fallback numbers and update when the function responds. If GitHub does not answer, the function returns the saved numbers and tries again after 5 minutes. An optional read-only GitHub token, stored as the Cloudflare secret `GITHUB_TOKEN`, raises the rate limit.

The rest of the site stays a static export. This is the only server code.

Files: `functions/api/github-stats.ts` (served at `/api/github-stats`), `src/hooks/use-github-stats.ts`, and the saved numbers in `src/constants/github-stats.ts`.

## Alternatives considered

- **Fetch at build time with a daily scheduled rebuild**: keeps the site fully static, but numbers are up to a day old and depend on a scheduled job.
- **Run Next.js on a server for ISR**: a hosting change that is too large for this need.
