import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { INK } from '../hero/constants';
import { posterArt } from './artwork';
import type { Poster } from './data';

interface PosterCardProps {
  poster: Poster;
}

export const PosterCard = ({ poster }: PosterCardProps) => {
  const { prompt, title, text, action, href, art, colors } = poster;
  const Art = posterArt[art];

  return (
    <li
      style={colors}
      className="group relative flex flex-col overflow-hidden rounded-2xl transition-[scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] has-focus-visible:ring-[3px] has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background motion-safe:active:scale-[0.985]"
    >
      {/* Fixed height keeps the artwork aligned across posters on desktop. */}
      <div className="flex items-end px-5 pt-5 sm:px-6 sm:pt-6 lg:h-24">
        <p
          className="max-w-72 text-pretty rounded-2xl rounded-bl-sm px-4 py-3 font-medium leading-snug"
          style={{ background: '#fff', color: INK }}
        >
          “{prompt}”
        </p>
      </div>
      <div className="mt-5 h-60">
        <Art />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-2xl font-semibold tracking-[-0.035em]">{title}</h3>
        <p className="mb-6 mt-2 text-pretty">{text}</p>
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-2 font-medium outline-none after:absolute after:inset-0"
        >
          <span className="underline decoration-current/40 underline-offset-4 transition-colors duration-150 [@media(hover:hover)]:group-hover:decoration-current">
            {action}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:[@media(hover:hover)]:group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </li>
  );
};
