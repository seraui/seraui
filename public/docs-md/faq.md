# Shadcn FAQ Section 

A FAQ section built from small parts: a header, a list of questions that open to show their answers, a search field, topic buttons, a two-column layout and a contact box for readers who did not find their answer. Each question is a button, and the answer slides open under it. The list comes in three styles, and the layout follows the width of the section, not the screen. It follows your theme, works with the keyboard, has no dependencies, and the sliding stops for reduced motion.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/faq/faq-view.tsx`

Type in the search field or pick a topic to filter the questions.

## Installation

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/faq/examples/cards.tsx`

## Numbered

`variant="numbered"` puts a number before each question and lines up the answer under the text. With `type="multiple"` several answers can be open together.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/faq/examples/numbered.tsx`

## Split Layout

`FaqSplit` puts the header and the contact box on the left and the list on the right. The left side stays in view while you scroll the list. When the section is narrow, it is one column. This demo also shows an answer with a link, and a `keywords` text so search finds it.

## Preview

Interactive component preview available in the web version.

## Code

See implementation in: `src/app/docs/faq/examples/split.tsx`

## Accessibility

- Each question is a `button` inside a heading, with `aria-expanded` and `aria-controls`. The answer is a `region` named by its question, and a closed answer is `inert`, so its links cannot be reached with the keyboard.
- Up arrow and down arrow move between questions, and Home and End jump to the first and last. Enter and Space open and close.
- The search field has a label and a search landmark. After each change a polite message says how many questions were found. The topic buttons tell whether they are pressed.
- The question uses an `h3` by default; pass `as="div"` to keep your page's own heading order.
- The open state is shown by the arrow turning and by the answer opening, not by colour only. Everything has a visible focus ring.
- Under `prefers-reduced-motion` the answers open without sliding and the arrow does not animate.

## Props

### FaqList

It also accepts the normal `div` props.

| Prop           | Type                                      | Default                | Description                                          |
| -------------- | ----------------------------------------- | ---------------------- | ---------------------------------------------------- |
| `items`        | `FaqItem[]`                               | None                      | The questions and answers. Required                  |
| `type`         | `"single"` or `"multiple"`                | `"single"`             | One open answer at a time, or any number             |
| `defaultValue` | `string[]`                                | `[]`                   | Ids of the answers that start open                   |
| `value`        | `string[]`                                | -                      | Open ids, for controlled use                         |
| `onValueChange`| `(value: string[]) => void`               | -                      | Called when the open ids change                      |
| `variant`      | `"divided"`, `"cards"` or `"numbered"`    | `"divided"`            | The style of the list                                |
| `searchable`   | `boolean`                                 | `false`                | Show a search field                                  |
| `categories`   | `boolean`                                 | `false`                | Show topic buttons made from the `category` values   |
| `as`           | `"h3"`, `"h4"` or `"div"`                 | `"h3"`                 | Element of each question                             |
| `searchLabel`  | `string`                                  | "Search questions"     | Label of the search field                            |
| `emptyText`    | `string`                                  | "No questions match your search." | Text when nothing is found                |

### FaqItem

| Field      | Type        | Description                                                |
| ---------- | ----------- | ---------------------------------------------------------- |
| `question` | `string`    | The question. Required                                     |
| `answer`   | `ReactNode` | The answer: text or any content. Required                  |
| `id`       | `string`    | Unique id. Defaults to the position, starting at `"1"`     |
| `category` | `string`    | Topic, used by the topic buttons                           |
| `keywords` | `string`    | Extra words that search should match                       |

### Other parts

| Part         | Props                                                              | What it does                                              |
| ------------ | ------------------------------------------------------------------ | --------------------------------------------------------- |
| `Faq`        | `section` props                                                    | The section. It measures its own width                    |
| `FaqHeader`  | `title`, `description`, `as`: `h1`, `h2`, `h3` or `div`, `align`: `center` or `left` | Heading and text. Children go below     |
| `FaqSplit`   | `aside`                                                            | Side content on the left, children on the right           |
| `FaqContact` | `title`, `description`, `href`, `label`                            | A box with a button for readers who need more help        |

`faqListVariants` is also exported.

## Upgrading

The file is now `faq.tsx` and holds a reusable `Faq` made of parts. Before, one `FAQ` component took a list and three colour names.

- Removed: the `colorScheme` prop and its fixed blue, purple and green classes, the `index` field, and the `title` prop on the component. Colours now come from your theme, so dark mode works without extra classes. The title is now a `FaqHeader`.
- Changed: `` is now ``, and `searchable` moved to `FaqList`.
- New: three styles, single and multiple open modes, topic buttons, a two-column layout, a contact box, keyboard navigation between questions, and closed answers that cannot be focused.
- The registry name `faq` is unchanged, so `add faq.json` still works, but the installed file is different.

---

**Component Path:** `faq/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
