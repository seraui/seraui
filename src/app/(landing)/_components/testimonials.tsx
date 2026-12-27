'use client';

import { useRef, useState } from 'react';
import { Button } from '@/app/docs/button/button';
import { Section, SectionHeader } from './section';
import {
  featuredTestimonials,
  moreTestimonials,
  type TestimonialItem,
} from './testimonials-data';

const Columns = ({ items }: { items: TestimonialItem[] }) => (
  <ul role="list" className="gap-4 sm:columns-2 lg:columns-3">
    {items.map((item) => (
      <li key={item.name} className="mb-4 break-inside-avoid">
        <figure className="rounded-2xl border bg-card p-5">
          <blockquote className="whitespace-pre-line text-pretty leading-relaxed">
            {item.text}
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <img
              src={`/images/testimonials/${item.photo}.webp`}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="size-10 rounded-full bg-muted object-cover"
            />
            <span className="min-w-0 text-sm">
              <span className="block font-medium">{item.name}</span>
              <span className="block text-muted-foreground">{item.title}</span>
            </span>
          </figcaption>
        </figure>
      </li>
    ))}
  </ul>
);

export const Testimonials = () => {
  const [expanded, setExpanded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    setExpanded(!expanded);
    // The page gets shorter above the button, so bring the button back into view.
    if (expanded) {
      requestAnimationFrame(() =>
        button.current?.scrollIntoView({ block: 'center' })
      );
    }
  };

  return (
    <Section id="testimonials">
      <SectionHeader id="testimonials" title="What developers say" />
      <Columns items={featuredTestimonials} />

      {/* A second set of columns, so the first six cards stay where they are. */}
      <div
        id="more-testimonials"
        hidden={!expanded}
        className="transition-[opacity,translate] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-none starting:translate-y-2 starting:opacity-0"
      >
        <Columns items={moreTestimonials} />
      </div>

      <div className="mt-4 flex justify-center">
        <Button
          ref={button}
          variant="outline"
          aria-expanded={expanded}
          aria-controls="more-testimonials"
          onClick={toggle}
        >
          {expanded ? 'Show fewer' : `Show ${moreTestimonials.length} more`}
        </Button>
      </div>
    </Section>
  );
};
