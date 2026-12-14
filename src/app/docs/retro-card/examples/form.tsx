"use client";

import { RetroCard, RetroCardHeader, RetroCardTitle, RetroCardDescription, RetroCardContent, RetroCardFooter } from "../retro-card";

const field = "h-10 w-full border-2 border-black bg-white px-3 font-mono text-sm text-black outline-none placeholder:text-neutral-500 focus-visible:ring-[3px] focus-visible:ring-black/30 dark:border-white dark:bg-neutral-900 dark:text-white dark:focus-visible:ring-white/40";

export default function FormExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <RetroCard accent="yellow" className="w-full max-w-sm">
        <form onSubmit={(e) => e.preventDefault()}>
          <RetroCardHeader>
            <RetroCardTitle>Login</RetroCardTitle>
            <RetroCardDescription>Enter your details.</RetroCardDescription>
          </RetroCardHeader>
          <RetroCardContent className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="rc-email" className="font-mono text-xs font-bold uppercase">Email</label>
              <input id="rc-email" type="email" placeholder="you@example.com" className={field} />
            </div>
            <div className="space-y-1">
              <label htmlFor="rc-pass" className="font-mono text-xs font-bold uppercase">Password</label>
              <input id="rc-pass" type="password" placeholder="••••••••" className={field} />
            </div>
          </RetroCardContent>
          <RetroCardFooter>
            <button
              type="submit"
              className="h-9 border-2 border-black bg-black px-4 font-mono text-sm font-bold text-white outline-none transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:opacity-90 active:scale-[0.97] motion-reduce:transition-opacity motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-black/40 dark:border-white dark:bg-white dark:text-black dark:focus-visible:ring-white/50"
            >
              Sign in
            </button>
          </RetroCardFooter>
        </form>
      </RetroCard>
    </div>
  );
}
