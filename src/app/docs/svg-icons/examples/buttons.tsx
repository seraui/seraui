"use client";

import { Icon } from "../svg-icons";

const btn =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border px-4 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4";

// Icons take the colour of the text, and are hidden from screen readers unless you pass a title.
export default function IconsButtons() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3 p-8">
      <button type="button" className={btn}><Icon name="download" size={16} />Download</button>
      <button type="button" className={`${btn} bg-primary text-primary-foreground hover:bg-primary/90`}>Continue<Icon name="arrow-right" size={16} /></button>
      <button type="button" aria-label="Delete" className={`${btn} px-0 text-destructive hover:bg-destructive/10 size-10`}><Icon name="trash" size={16} /></button>
      <span className="inline-flex items-center gap-2 text-sm text-emerald-600"><Icon name="check-circle" size={18} title="Success" />Saved</span>
    </div>
  );
}
