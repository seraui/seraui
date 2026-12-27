"use client";

import { useEffect, useState } from "react";
import {
  fallbackGitHubStats,
  type GitHubStats,
} from "@/constants/github-stats";

let request: Promise<GitHubStats> | undefined;

/** One request per page load, shared by every component that shows the numbers. */
function loadStats() {
  request ??= fetch("/api/github-stats")
    .then((res) => (res.ok ? res.json() : fallbackGitHubStats))
    .then((data: Partial<GitHubStats>) =>
      typeof data.stars === "number" && typeof data.contributors === "number"
        ? { stars: data.stars, contributors: data.contributors }
        : fallbackGitHubStats
    )
    // The function does not run in `npm run dev`, so the saved numbers stay.
    .catch(() => fallbackGitHubStats);
  return request;
}

export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState(fallbackGitHubStats);

  useEffect(() => {
    let active = true;
    loadStats().then((next) => {
      if (active) setStats(next);
    });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}
