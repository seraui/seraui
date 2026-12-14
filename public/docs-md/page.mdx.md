# Sera UI

**A React & Next.js component library you copy into your project: accessible, easy to change, and built with Tailwind CSS.**

---

## What is Sera UI?

Sera UI is a growing set of hand-written, reusable React components. You do not install it as a package. You add a component with one command, or copy its code, and from then on the file is yours to edit.

> Not a package. Not a black box. Just code you own and control.

---

### Features at a Glance

* **Accessible** — Real links and buttons, labels for screen readers, visible focus, and keyboard support. Moving effects switch off for people who prefer reduced motion.
* **Easy to customize** — Styled with Tailwind utilities and your theme colors, so a component follows your brand and your dark mode.
* **Few dependencies** — Most components use only React, Tailwind CSS and two small helpers (`cn` and `class-variance-authority`). Animations are CSS, so there is no animation library to add. A component that needs something else says so on its page.
* **TypeScript** — Typed props, and examples you can copy.
* **Works with shadcn/ui** — The registry uses the shadcn CLI, so it fits any project that already has it.
* **Framework ready** — Next.js, Vite, Remix, Astro and any other React setup that runs Tailwind CSS.

---

### Philosophy

Nice interfaces should not need an opinionated library or a complicated API. Sera UI keeps it simple:

* **Full control** — Every line is yours to edit.
* **Modern stack** — React, Tailwind CSS v4 and TypeScript.
* **Faster shipping** — Skip the boilerplate and work on your features.
* **No lock-in** — No version to keep up with. Updating a component is optional.

Whether you build a landing page, a dashboard or a full web app, you get flexible building blocks that you can read.

---

## Getting Started

Two ways to use a component:

1. **The CLI** (recommended): one command adds the file and its dependencies.
2. **Copy and paste**: take the code from the page and add it yourself.

New to the setup? Read the [Installation guide](/docs/installation) first. It takes a few minutes.

---

### Add a component

Run one of these commands in your project to add a component (here, `Button`):

### NPM
```bash
npx shadcn@latest add "https://seraui.com/registry/button.json"
```

### PNPM
```bash
pnpm dlx shadcn@latest add "https://seraui.com/registry/button.json"
```

### Yarn
```bash
yarn dlx shadcn@latest add "https://seraui.com/registry/button.json"
```

### Bun
```bash
bunx shadcn@latest add "https://seraui.com/registry/button.json"
```

The CLI writes the component into your project, installs the packages it needs, and adds any CSS it uses, such as animation keyframes. Every component page shows its own command in the **Installation** section.

---

### Copy and paste

Prefer to do it by hand?

1. **Pick a component** in the [component list](/docs).
2. **Copy the code** from the **Code** tab, or from **Manual** in the Installation section.
3. **Check what it needs.** The page lists extra packages, and some components also need a few lines of CSS for animations (the page says so). Your project needs Tailwind CSS v4 and a `cn` helper, as in the [Installation guide](/docs/installation#what-you-need).
4. **Paste and edit.** Change the Tailwind classes and props to match your design.

---

### What's Next

* [Installation guide](/docs/installation)
* [All components](/docs)
* [Contribute on GitHub](https://github.com/seraui/seraui)

---

**Component Path:** `page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
