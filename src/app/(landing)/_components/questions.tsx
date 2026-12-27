import { FaqList } from '@/app/docs/faq/faq';
import { Section } from './shared/section';

const items = [
  {
    question: 'How is this different from shadcn/ui?',
    answer:
      'shadcn/ui gives you the base components. Sera UI adds animated components, effects and page sections, installed with the same CLI.',
  },
  {
    question: 'Is it really free?',
    answer: "Yes. It's MIT licensed, including for commercial projects.",
  },
  {
    question: 'Do I need shadcn/ui already?',
    answer: (
      <>
        You need React, Tailwind CSS v4 and the <code>cn</code> helper.{' '}
        <code>shadcn init</code> sets up the helper and theme.
      </>
    ),
  },
  {
    question: 'Will it match my theme?',
    answer:
      'Most components use your shadcn theme variables, so they follow your colors and dark mode. Some effects have their own colors, which you can edit.',
  },
  {
    question: 'Can I change the code?',
    answer: 'Yes. The files are copied into your project.',
  },
  {
    question: 'What about reduced motion?',
    answer:
      "Most animated components respect the visitor's reduced-motion setting.",
  },
];

/**
 * `FaqList` sizes its text and padding by a container named `faq`, which its own `Faq`
 * wrapper would provide together with a second section and other spacing. So this section
 * takes that name. The columns below only measure the section and do not need it.
 */
export const Questions = () => (
  <Section
    id="faq"
    title="Questions"
    description="Short answers to what people ask first."
    className="@container/faq py-12 sm:py-16"
    headerClassName="mb-0 gap-4 sm:mb-0 @3xl:sticky @3xl:top-6"
    columns="gap-10 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl:gap-14"
  >
    <FaqList
      items={items}
      type="multiple"
      defaultValue={['1']}
      className="min-w-0"
    />
  </Section>
);
