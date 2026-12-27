'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

// Every preview is a real component, so they load only when the visitor gets close.
const PreviewWall = dynamic(() => import('./preview-wall'), { ssr: false });

/** Copy on one side, and on the other an endless wall of live sections to drag in any direction. */
export const PageSections = () => {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '1000px' }
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sections"
      aria-labelledby="sections-title"
      className="relative scroll-mt-10 overflow-hidden lg:h-[54rem] lg:scroll-mt-0"
    >
      <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-6xl items-center px-4 pt-14 sm:px-6 lg:pt-0">
        <div className="pointer-events-auto">
          <h2
            id="sections-title"
            className="text-[clamp(2.75rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.045em]"
          >
            <span className="text-muted-foreground">Start with</span>
            <br />
            whole sections
          </h2>
          <p className="mt-6 max-w-[23rem] text-balance text-lg leading-relaxed text-muted-foreground">
            Heroes, pricing, sign-in forms and more. Drag to look around and open the one you like.
          </p>
        </div>
      </div>

      <div className="mt-10 lg:absolute lg:inset-y-0 lg:left-[max(30rem,calc(50%-6rem))] lg:right-0 lg:mt-0">
        <div
          ref={stage}
          className="h-[34rem] [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] sm:h-[42rem] lg:h-full lg:[mask-image:linear-gradient(to_bottom,transparent,#000_16%,#000_84%,transparent),linear-gradient(to_right,transparent,rgb(0_0_0/0.08)_8%,rgb(0_0_0/0.35)_18%,rgb(0_0_0/0.8)_30%,#000_38%)]"
        >
          {near && <PreviewWall />}
        </div>
      </div>
    </section>
  );
};
