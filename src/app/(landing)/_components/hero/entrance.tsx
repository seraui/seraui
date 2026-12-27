import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { BRAND, EASE_OUT } from './constants';

/* ------------------------------------------------------------------ */
/* Entrance: one CSS stagger, no JS, skipped under reduced motion.     */
/* ------------------------------------------------------------------ */

export const EntranceStyles = () => (
  <style>{`
    @keyframes hero-rise {
      from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
    }
    .hero-in { animation: hero-rise 640ms ${EASE_OUT} both; }

    /* Badge: a light that travels round the pill's border, with a halo.
       It loops and repaints on purpose: the approved look. */
    @property --hero-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
    @keyframes hero-spin { to { --hero-angle: 360deg; } }
    .hero-beam, .hero-halo {
      position: absolute; inset: -1px; border-radius: inherit; pointer-events: none;
      background: conic-gradient(from var(--hero-angle), transparent 0 62%, ${BRAND[0]} 78%, ${BRAND[1]} 86%, ${BRAND[2]} 93%, transparent 100%);
      animation: hero-spin 3.6s linear infinite;
    }
    .hero-beam {
      padding: 1px;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    }
    .hero-halo { z-index: -1; filter: blur(12px); opacity: 0.55; }

    /* "New" chip: three soft glows drift and blend, like an assistant's orb.
       Unrelated periods, so the mix never visibly repeats. All slower than the
       beam above, so the two don't compete. Transform only, on the GPU. */
    @keyframes hero-orb-blue {
      from { transform: translate3d(-22%, -12%, 0); }
      to { transform: translate3d(30%, 14%, 0) scale(1.2); }
    }
    @keyframes hero-orb-violet {
      from { transform: translate3d(26%, 16%, 0) scale(1.15); }
      to { transform: translate3d(-28%, -14%, 0) scale(0.95); }
    }
    @keyframes hero-orb-lilac {
      from { transform: translate3d(-14%, 20%, 0); }
      to { transform: translate3d(22%, -18%, 0); }
    }
    .hero-orb { position: absolute; animation: 5s ease-in-out infinite alternate; }
    .hero-orb-blue {
      inset: -50%; animation-name: hero-orb-blue;
      background: radial-gradient(ellipse at 35% 50%, ${BRAND[3]}, transparent 62%);
    }
    .hero-orb-violet {
      inset: -50%; animation-name: hero-orb-violet; animation-duration: 7s;
      background: radial-gradient(ellipse at 65% 45%, ${BRAND[0]}, transparent 62%);
    }
    .hero-orb-lilac {
      inset: -25%; opacity: 0.8; animation-name: hero-orb-lilac; animation-duration: 6s;
      background: radial-gradient(ellipse at 50% 95%, ${BRAND[1]}, transparent 62%);
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-in, .hero-beam, .hero-halo, .hero-orb { animation: none; }
    }
  `}</style>
);

/** Fades its child in at `delay` ms as part of the hero entrance. */
export const In = ({
  delay,
  className,
  children,
  as: Tag = 'div',
}: {
  delay: number;
  className?: string;
  children: ReactNode;
  as?: 'div' | 'span' | 'p';
}) => (
  <Tag className={cn('hero-in', className)} style={{ animationDelay: `${delay}ms` }}>
    {children}
  </Tag>
);
