import Header from '@/components/site/header';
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
