import { navigation } from '@/constants/navigation';

export type Page = { label: string; href: string; group: string };

const MAX_RESULTS = 5;
/** Below this, two names only share a few letters by chance. */
const MIN_SIMILARITY = 0.3;

const pages: Page[] = navigation.flatMap((group) =>
  group.children.map(({ label, href }) => ({ label, href, group: group.label }))
);

/** Shown when nothing resembles the query. */
export const popularPages = [
  '/docs',
  '/docs/installation',
  '/docs/button',
  '/docs/hero',
  '/docs/text',
].flatMap((href) => pages.find((page) => page.href === href) ?? []);

const lastSegment = (path: string) => path.split('/').filter(Boolean).pop() ?? '';

/** The words of a path's last segment: `/docs/glow-buton` gives `glow buton`. */
export const pathToQuery = (path: string) => lastSegment(path).replace(/[-_]+/g, ' ');

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');

const letterPairs = (text: string) =>
  Array.from({ length: Math.max(0, text.length - 1) }, (_, i) => text.slice(i, i + 2));

/**
 * How alike two normalized names are. From 0 to 1 it is the share of letter pairs they have in
 * common, so typos still match. A name that contains the whole query scores above 1.
 */
const similarity = (query: string, name: string) => {
  if (!query || !name) return 0;
  if (name.includes(query)) return 1 + query.length / name.length;

  const queryPairs = letterPairs(query);
  const unmatched = letterPairs(name);
  const total = queryPairs.length + unmatched.length;
  let shared = 0;
  for (const pair of queryPairs) {
    const index = unmatched.indexOf(pair);
    if (index === -1) continue;
    unmatched.splice(index, 1);
    shared++;
  }
  return total ? (2 * shared) / total : 0;
};

/** The docs pages whose title or slug is most like `query`, best first. Empty if none is close. */
export const findClosestPages = (query: string): Page[] => {
  const wanted = normalize(query);
  return pages
    .map((page) => ({
      page,
      score: Math.max(
        similarity(wanted, normalize(page.label)),
        similarity(wanted, normalize(lastSegment(page.href)))
      ),
    }))
    .filter(({ score }) => score > MIN_SIMILARITY)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map(({ page }) => page);
};
