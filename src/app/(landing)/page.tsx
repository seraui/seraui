import Header from '@/components/site/header';
import { allKeywords } from '@/lib/metadata';
import type { Metadata } from 'next';
import registry from '../../../public/registry/registry.json';
import { AiTools } from './_components/ai-tools';
import { Effects } from './_components/effects';
import { Footer } from './_components/footer';
import { HeroPrototype } from './_components/hero-prototype';
import { Install } from './_components/install';
import { OpenSource } from './_components/open-source';
import { PageSections } from './_components/page-sections';
import { Questions } from './_components/questions';
import { Testimonials } from './_components/testimonials';

// Force static generation for landing page
export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source',
  description:
    "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
  keywords: allKeywords,
  openGraph: {
    title: 'Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source',
    description:
      "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
    type: 'website',
    images: [
      {
        url: 'https://seraui.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source',
    description:
      "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
    images: ['https://seraui.com/og-image.png'],
  },
};

export default function Page() {
  return (
    <div className="landing min-h-screen bg-background text-foreground">
      <Header look="landing" />
      <main>
        {/* PROTOTYPE: hero variant A. */}
        <HeroPrototype componentCount={registry.items.length} />
        <Install />
        <Effects />
        <PageSections />
        <AiTools />
        <OpenSource />
        <Testimonials />
        <Questions />
      </main>
      <Footer />
    </div>
  );
}
