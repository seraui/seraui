import Link from 'next/link';
import { useEffect, useState, type ComponentType } from 'react';
import BentoView from '@/app/docs/bento-grid/bento-grid-view';
import BentoDashboard from '@/app/docs/bento-grid/examples/dashboard';
import FaqCards from '@/app/docs/faq/examples/cards';
import FaqNumbered from '@/app/docs/faq/examples/numbered';
import FaqSplit from '@/app/docs/faq/examples/split';
import FooterBig from '@/app/docs/footer/examples/big';
import FooterNewsletter from '@/app/docs/footer/examples/newsletter';
import ForgotPasswordCode from '@/app/docs/forgotpassword/examples/code';
import ForgotPasswordView from '@/app/docs/forgotpassword/forgotpassword-view';
import HeroAurora from '@/app/docs/hero/examples/aurora';
import HeroSplit from '@/app/docs/hero/examples/split';
import HeroWaitlist from '@/app/docs/hero/examples/waitlist';
import HeroView from '@/app/docs/hero/hero-view';
import LoginEmail from '@/app/docs/login/examples/email';
import LoginGradient from '@/app/docs/login/examples/gradient';
import LoginSplit from '@/app/docs/login/examples/split';
import LoginView from '@/app/docs/login/login-view';
import PricingInverted from '@/app/docs/pricing/examples/inverted';
import PricingSeats from '@/app/docs/pricing/examples/seats';
import PricingSimple from '@/app/docs/pricing/examples/simple';
import PricingView from '@/app/docs/pricing/pricing-view';
import SignUpBrutalist from '@/app/docs/signin/examples/brutalist';
import SignUpSteps from '@/app/docs/signin/examples/steps';
import TwoStepView from '@/app/docs/twostep/twostep-view';
import NewsletterView from '@/app/docs/waitlist/waitlist-view';
import { getComponentReference } from '@/lib/component-reference';
import { cn } from '@/lib/utils';
import type { RegistryName } from '@/scripts/components';
import { InfiniteWall } from './infinite-wall';
import { Scaled } from './scaled';

type Preview = {
  name: RegistryName;
  View: ComponentType;
  /** Layout width before scaling. */
  width: number;
  /** Always show this one in dark mode. */
  dark?: boolean;
};

/** The original previews from the docs. Mixed, so neighbours never look alike. */
const previews: Preview[][] = [
  [
    { name: 'hero', View: HeroSplit, width: 1040 },
    { name: 'pricing', View: PricingInverted, width: 960 },
    { name: 'login', View: LoginSplit, width: 960, dark: true },
    { name: 'signin', View: SignUpSteps, width: 520 },
    { name: 'faq', View: FaqNumbered, width: 960 },
  ],
  [
    { name: 'hero', View: HeroAurora, width: 1000, dark: true },
    { name: 'signin', View: SignUpBrutalist, width: 560 },
    { name: 'pricing', View: PricingView, width: 960 },
    { name: 'bento-grid', View: BentoDashboard, width: 900 },
    { name: 'waitlist', View: NewsletterView, width: 520, dark: true },
  ],
  [
    { name: 'login', View: LoginGradient, width: 520 },
    { name: 'hero', View: HeroView, width: 1000 },
    { name: 'faq', View: FaqSplit, width: 960, dark: true },
    { name: 'twostep', View: TwoStepView, width: 520 },
    { name: 'pricing', View: PricingSimple, width: 900 },
  ],
  [
    { name: 'pricing', View: PricingSeats, width: 900, dark: true },
    { name: 'footer', View: FooterNewsletter, width: 1000 },
    { name: 'forgotpassword', View: ForgotPasswordView, width: 520 },
    { name: 'hero', View: HeroWaitlist, width: 1000 },
    { name: 'login', View: LoginEmail, width: 520 },
  ],
  [
    { name: 'bento-grid', View: BentoView, width: 960 },
    { name: 'login', View: LoginView, width: 520, dark: true },
    { name: 'faq', View: FaqCards, width: 960 },
    { name: 'footer', View: FooterBig, width: 1000 },
    { name: 'forgotpassword', View: ForgotPasswordCode, width: 520 },
  ],
];

const Card = ({ name, View, width, dark }: Preview) => {
  const { href, title } = getComponentReference(name);
  return (
    <div className="relative rounded-[20px] border border-foreground/10 bg-foreground/[0.04] p-1.5">
      <div inert className={cn('overflow-hidden rounded-[14px] ring-1 ring-foreground/10', dark && 'dark')}>
        <div className="landing bg-background text-foreground">
          <Scaled width={width}>
            <View />
          </Scaled>
        </div>
      </div>
      {/* The wall itself takes keyboard focus: arrow keys move it and Enter opens the middle card. */}
      <Link
        data-wall-link
        href={href}
        aria-label={title}
        tabIndex={-1}
        draggable={false}
        className="absolute inset-0 rounded-[20px] outline-none data-middle:ring-[3px] data-middle:ring-inset data-middle:ring-ring"
      />
    </div>
  );
};

const columns = previews.map((column) =>
  column.map((preview, i) => <Card key={i} {...preview} />)
);
/** Enough to fill a phone or tablet in every direction, with less to run. */
const fewerColumns = columns.slice(0, 3);

const PreviewWall = () => {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 64rem)').matches);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem)');
    const update = () => setWide(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <InfiniteWall
      columns={wide ? columns : fewerColumns}
      label="Section previews. Arrow keys move the wall, Enter opens the outlined section."
      className="h-full opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] data-ready:opacity-100"
      cardClassName="w-[17rem] transition-opacity duration-200 sm:w-[23rem] xl:w-[26rem] [@media(hover:hover)]:group-hover/wall:group-not-data-dragging/wall:opacity-45 [@media(hover:hover)]:group-hover/wall:group-not-data-dragging/wall:hover:opacity-100"
    />
  );
};

export default PreviewWall;
