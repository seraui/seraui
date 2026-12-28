"use client";

import { HtmlCodeTabs } from "../html-code";

const code = `<div class="flex h-full items-center justify-center p-8">
  <button class="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-blue-700">
    Click me
  </button>
</div>`;

export default function HtmlCodeDemo() {
  return <HtmlCodeTabs className="mx-auto max-w-md" code={code} title="Preview" fileName="button.html" />;
}
