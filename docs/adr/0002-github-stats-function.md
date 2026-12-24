# 0002: One Cloudflare Function for GitHub Stats

- **Status**: Accepted, not yet built (ships with the new homepage sections)
- **Date**: 2026-12-24

## Context

The homepage and header show GitHub numbers (stars, contributors). Today each visitor's browser calls the GitHub API, which is rate limited and shows "0" when it fails. The site is a static export on Cloudflare Pages, so Next.js ISR is not available.

## Decision

Add a single Cloudflare Pages Function that fetches the numbers from GitHub and caches them for 1 hour. Pages render with saved fallback numbers and update when the function responds. An optional read-only GitHub token, stored as a Cloudflare secret, raises the rate limit.

The rest of the site stays a static export. This is the only server code.

## Alternatives considered

- **Fetch at build time with a daily scheduled rebuild**: keeps the site fully static, but numbers are up to a day old and depend on a scheduled job.
- **Run Next.js on a server for ISR**: a hosting change that is too large for this need.
