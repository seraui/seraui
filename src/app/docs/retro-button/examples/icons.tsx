"use client";

import RetroButton from "../retro-button";

const Download = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);
const Heart = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export default function IconsExample() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-5 p-8">
      <RetroButton><Download />Download</RetroButton>
      <RetroButton variant="secondary">Next<Arrow /></RetroButton>
      <RetroButton size="icon" aria-label="Like"><Heart /></RetroButton>
      <RetroButton size="icon" variant="outline" aria-label="Next"><Arrow /></RetroButton>
    </div>
  );
}
