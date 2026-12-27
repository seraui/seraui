export type GitHubStats = { stars: number; contributors: number };

/**
 * Saved numbers (2026-12-24). Pages render these first, and keep them when the
 * live numbers from `functions/api/github-stats.ts` are not available.
 */
export const fallbackGitHubStats: GitHubStats = {
  stars: 1345,
  contributors: 18,
};
