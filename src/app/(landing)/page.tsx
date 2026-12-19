import Header from '@/components/site/header';
import type { Metadata } from 'next';
import { FeatureSection } from './_components/feature';
import { Footer } from './_components/footer';
import { Hero } from './_components/hero';
import Testimonial from './_components/testimonial';

// Force static generation for landing page
export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source',
  description:
    "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
  keywords: [
    'React components',
    'UI library',
    'Tailwind CSS',
    'Framer Motion',
    'TypeScript',
  ],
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
        alt: 'Sera UI - Open Source React Component Library',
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
    <main className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen">
      <Header />
      <Hero />
      <FeatureSection />
      <Testimonial />
      <Footer />
    </main>
  );
}
