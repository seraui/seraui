import Header from '@/components/site/header';
import { PageLookup } from '@/components/site/page-lookup';
import { Footer } from './(landing)/_components/footer';

export default function NotFound() {
  return (
    <div className="landing min-h-screen bg-background text-foreground">
      <Header look="landing" />
      <main>
        <PageLookup />
      </main>
      <Footer />
    </div>
  );
}
