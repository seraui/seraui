import { FaqList } from '@/app/docs/faq/faq';
import { Section } from './section';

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

/** `@container/faq` is what `FaqList` measures to pick its text size and padding. */
export const Questions = () => (
  <Section
    id="faq"
    title="Questions"
    description="Short answers to what people ask first."
    className="@container/faq py-12 sm:py-16"
    headerClassName="mb-0 sm:mb-0 [&>p]:mt-4 @3xl/faq:sticky @3xl/faq:top-6"
    columns="gap-10 @3xl/faq:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl/faq:gap-14"
  >
    <FaqList
      items={items}
      type="multiple"
      defaultValue={['1']}
      className="min-w-0"
    />
  </Section>
);
