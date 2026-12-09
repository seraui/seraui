"use client";

import { HtmlCodeTabs } from "../html-code";

const code = `<!-- A profile card -->
<div class="flex min-h-full items-center justify-center p-6">
  <div class="w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900">
    <div class="h-20 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
    <div class="px-5 pb-5">
      <div class="-mt-8 flex size-16 items-center justify-center rounded-full border-4 border-white bg-zinc-100 text-xl font-bold dark:border-zinc-900 dark:bg-zinc-800">A</div>
      <h3 class="mt-3 text-lg font-semibold dark:text-white">Aura</h3>
      <p class="text-sm text-zinc-500">UI/UX Designer</p>
      <a href="#" class="mt-4 block rounded-lg bg-zinc-900 py-2 text-center text-sm font-medium text-white dark:bg-white dark:text-zinc-900">Follow</a>
    </div>
  </div>
</div>`;

export default function CardExample() {
  return <HtmlCodeTabs className="mx-auto max-w-md" code={code} title="Card" fileName="card.html" height={400} />;
}
