"use client";

import { HtmlCodeTabs } from "../html-code";

const code = `<form class="mx-auto max-w-sm space-y-3 p-6">
  <label class="block text-sm font-medium">Email</label>
  <input type="email" placeholder="you@example.com" class="w-full rounded-md border px-3 py-2 text-sm dark:bg-zinc-900" />
  <button class="w-full rounded-md bg-blue-600 py-2 text-sm font-medium text-white">Subscribe</button>
</form>`;

export default function CodeFirst() {
  return (
    <HtmlCodeTabs
      className="mx-auto max-w-md"
      code={code}
      title="Result"
      fileName="form.html"
      defaultTab="code"
      height={260}
    />
  );
}
