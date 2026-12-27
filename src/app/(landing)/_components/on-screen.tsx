'use client';

import { useEffect, useRef } from 'react';

/** Pauses the CSS animations of its children while they are out of view. */
export const OnScreen = (props: React.ComponentProps<'div'>) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Set the attribute directly, so scrolling never causes a React render.
    const observer = new IntersectionObserver(([entry]) =>
      el.toggleAttribute('data-offscreen', !entry.isIntersecting)
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} {...props} />;
};
