'use client';

import { ArrowRight, Search } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { findClosestPages, pathToQuery, popularPages } from '@/lib/closest-pages';
import { cn } from '@/lib/utils';

const decodePath = (path: string) => {
  try {
    return decodeURIComponent(path);
  } catch {
    // A malformed escape such as `/%E0%A4%A`.
    return path;
  }
};

const enterClass =
  'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 fill-mode-both duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]';

/** The body of the 404 page: the docs pages closest to the address that failed, and a field to refine them. */
export const PageLookup = () => {
  // One exported 404.html answers every bad URL, so the address is only known in the browser.
  const [path, setPath] = useState<string>();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const failed = decodePath(window.location.pathname);
    setPath(failed);
    setQuery(pathToQuery(failed));
  }, []);

  const matches = findClosestPages(query);
  const hasMatches = matches.length > 0;
  // Hidden until the address is read, so the fallback list never flashes before the matches.
  const enter = path === undefined ? 'invisible' : enterClass;

  return (
    <section
      aria-labelledby="not-found-title"
      className="mx-auto min-h-svh w-full max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40"
    >
      <noscript>
        <style>{'[data-lookup] { visibility: visible !important; }'}</style>
      </noscript>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-end">
        <div data-lookup className={cn('min-w-0', enter)}>
          <p className="truncate font-mono text-sm text-muted-foreground">
            404 <span className="text-foreground">{path}</span>
          </p>
          <h1
            id="not-found-title"
            className="mt-4 text-[clamp(2.75rem,7.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          >
            <span className="sr-only">Page not found. </span>
            {hasMatches ? 'Did you mean' : 'Try one of these'}
          </h1>
        </div>

        <div data-lookup className={cn(enter, 'delay-75')}>
          <label className="flex h-12 items-center gap-3 rounded-full border border-foreground/12 bg-foreground/[0.04] px-5 transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <span className="sr-only">Search pages</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>
      </div>

      <ul
        role="list"
        data-lookup
        aria-labelledby="not-found-title"
        className={cn('mt-12 border-t sm:mt-16', enter, 'delay-150')}
      >
        {(hasMatches ? matches : popularPages).map(({ label, href, group }, i) => (
          <li key={href} className="border-b">
            <Link
              href={href}
              className="group flex items-center gap-4 rounded-sm py-5 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-6"
            >
              <span
                className={cn(
                  // The logo's violet, and its lighter tint on dark.
                  'min-w-0 flex-1 text-2xl font-semibold tracking-[-0.03em] transition-colors duration-150 sm:text-4xl [@media(hover:hover)]:group-hover:text-[#8c52ff] dark:[@media(hover:hover)]:group-hover:text-[#b794ff]',
                  hasMatches && i === 0 && 'text-[#8c52ff] dark:text-[#b794ff]'
                )}
              >
                {label}
              </span>
              <span className="hidden text-sm text-muted-foreground sm:block">{group}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>

      <p role="status" className="sr-only">
        {path === undefined
          ? ''
          : hasMatches
            ? `${matches.length} matching ${matches.length === 1 ? 'page' : 'pages'}`
            : 'No matching pages. Showing popular pages.'}
      </p>
    </section>
  );
};
