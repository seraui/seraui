"use client";

import { GradientAccordion } from "./gradient-accordion";

const items = [
  { title: "Is it legal to download photos from Instagram?", content: "Generally yes, for personal use. Respect copyright and privacy, and do not use downloaded content commercially without permission from its owner." },
  { title: "Do I need an Instagram account?", content: "No. You only need the public URL of the photo or video you wish to download." },
  { title: "Can I download photos in high resolution?", content: "Yes. The tool downloads the highest resolution available, so the quality matches the original upload." },
  { title: "Is it safe to use?", content: "Absolutely. The service is secure and respects your privacy. We do not store your photos or track your download history." },
];

export default function GradientAccordionView() {
  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tight">FAQ</h2>
      <GradientAccordion items={items} defaultValue={["0"]} />
    </div>
  );
}
