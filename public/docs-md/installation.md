# Installation

Sera UI components are plain React files. You add them to your project with the shadcn CLI, or copy them by hand. There is nothing to install globally.

## What you need

* A **React project**: Next.js, Vite, Remix, Astro or another one. [Pick your framework](#set-up-your-project) below if you are starting new.
* **Node.js 18 or newer**, with npm, pnpm, yarn or bun.
* **Tailwind CSS v4.** Its theme lives in your CSS file, not in `tailwind.config.js`.
* **A `cn` helper** in `lib/utils.ts` (`@/lib/utils`). It merges class names. The next step creates it for you.
* **TypeScript** is recommended. The components are `.tsx`, and plain JavaScript projects can rename them to `.jsx`.

Some components need a small extra package, such as `class-variance-authority`. The CLI installs it for you. With a manual install, the component page lists it.

---

## Set up your project 

Sera UI follows the shadcn/ui installation. Choose your framework and follow its guide up to the point where you run `shadcn init`:

If your project already uses shadcn/ui, you are ready. If not, run this once in your project:

```bash
npx shadcn@latest init
```

It creates `components.json`, adds the `cn` helper in `lib/utils.ts`, and puts the theme variables in your CSS file.

---

## Add a component with the CLI (recommended)

Every component installs by name, such as `@seraui/button`. Sera UI is in the shadcn registry directory, so there is nothing to configure:

### NPM
```bash
npx shadcn@latest add @seraui/button
```

### PNPM
```bash
pnpm dlx shadcn@latest add @seraui/button
```

### Yarn
```bash
yarn dlx shadcn@latest add @seraui/button
```

### Bun
```bash
bunx shadcn@latest add @seraui/button
```

The command:

1. writes the component file into your `components` folder (`components/ui` by default),
2. installs the packages the component needs,
3. adds CSS the component uses, such as animation keyframes, to your global CSS file.

Replace `button` with the name from the component's Installation section, for example `dock`, `loaders` or `gradientgen`.

---

## Add a component by hand

1. Open the component page and copy the file from **Manual** in the Installation section.
2. Save it in your project, for example `components/ui/button.tsx`.
3. Install any package the page lists, for example `npm install class-variance-authority`.
4. Check the import of `cn`: the components use `import { cn } from "@/lib/utils"`. Change the path if your alias is different.
5. If the page mentions CSS (animations), copy it into your global CSS. Add the keyframes, and add the `--animate-*` lines to your `@theme` block.

---

## Try it

Add the component to any page:

```tsx

export default function Page() {
  return Click me;
}
```

Run your dev server. You should see a styled button.

---

## Troubleshooting

**`Cannot find module '@/lib/utils'`**

The `cn` helper is missing. Run `npx shadcn@latest init`, or create `lib/utils.ts`:

```ts

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Colors or borders look wrong**

The component uses theme tokens such as `bg-primary` and `text-muted-foreground`. They come from the CSS variables that `shadcn init` adds. Check that your global CSS file is imported in your root layout.

**An animation does not move**

The component needs keyframes in your CSS. Run the CLI install again (it adds them), or copy them by hand as in step 5 above.

**The CLI cannot reach the registry**

If it does not recognize `@seraui`, check that you run `shadcn@latest`: older versions do not support namespaces. You can also install from the full URL:

```bash
npx shadcn@latest add "https://seraui.com/registry/button.json"
```

If that fails too, open the URL in your browser. If it loads, check your network or proxy. If it does not, [open an issue](https://github.com/seraui/seraui/issues) with the component name.

---

## What's next

* [Browse the components](/docs)
* [Contribute on GitHub](https://github.com/seraui/seraui)

Still stuck? [Open an issue](https://github.com/seraui/seraui/issues).

---

**Component Path:** `installation/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
