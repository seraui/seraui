import { Faq, FaqHeader, FaqList, FaqSplit } from '@/app/docs/faq/faq';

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

export const Questions = () => (
  <Faq
    id="faq"
    aria-label="Frequently asked questions"
    className="scroll-mt-14 bg-transparent [&>div]:max-w-6xl"
  >
    <FaqSplit
      aside={
        <FaqHeader
          align="left"
          title="Questions"
          description="Short answers to what people ask first."
          className="[&_h2]:font-semibold"
        />
      }
    >
      <FaqList items={items} type="multiple" defaultValue={['1']} />
    </FaqSplit>
  </Faq>
);
