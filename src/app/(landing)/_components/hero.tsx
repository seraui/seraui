import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AuroraText } from '@/app/docs/aurora/aurora';
import { Button } from '@/app/docs/button/button';
import { Collage } from './collage';
import { CopyCommand } from './copy-command';

export const Hero = ({ componentCount }: { componentCount: number }) => (
  <section aria-labelledby="hero-title" className="relative">
    <div
      aria-hidden="true"
      className="grid-bg-hero absolute inset-x-0 top-0 h-[36rem] [mask-image:linear-gradient(#000,transparent)]"
    />

    <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="mb-5 text-sm font-medium text-muted-foreground">
          Free and open source. Works with the shadcn CLI.
        </p>

        <h1
          id="hero-title"
          className="text-[min(9vw,2.25rem)] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="block">
            Make your{' '}
            <Image
              src="/images/rose.webp"
              alt=""
              width={70}
              height={70}
              priority
              unoptimized
              className="mx-0.5 inline size-[1em] align-[-0.12em]"
            />{' '}
            shadcn
          </span>
          <span className="block">
            site{' '}
            <AuroraText colors={['#f43f5e', '#fb7185', '#f97316']}>
              move.
            </AuroraText>
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
          Animated components, text effects and ready-made page sections for
          shadcn/ui. One command installs the code into your project, styled by
          your own theme.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link href="/docs">
              Browse components
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/docs/hero">Explore sections</Link>
          </Button>
        </div>

        <div className="mt-8 flex w-full flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Try it: install the Hero section
          </p>
          <CopyCommand command="npx shadcn@latest add https://seraui.com/registry/hero.json" />
        </div>
      </div>

      <Collage componentCount={componentCount} />
    </div>
  </section>
);
