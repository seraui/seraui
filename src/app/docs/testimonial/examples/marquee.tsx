"use client";

import { Testimonial, TestimonialAuthor, TestimonialCard, TestimonialHeader, TestimonialMarquee, TestimonialQuote } from "../testimonial";

const row1 = [
  { name: "Shekinah Tshikulila", role: "Software Engineer", src: "https://i.pinimg.com/736x/6f/a3/6a/6fa36aa2c367da06b2a4c8ae1cf9ee02.jpg", text: "Clean components that match my theme straight away." },
  { name: "Jonathan Yombo", role: "Software Engineer", src: "https://i.pinimg.com/736x/89/4e/16/894e16749bb2800527958cf7813b998e.jpg", text: "No extra packages, no version problems." },
  { name: "Yucel Farukşahan", role: "Creator, Tailkits", src: "https://i.pinimg.com/736x/5a/ac/66/5aac6619a8b81993b10be58fbded3951.jpg", text: "Good defaults and real keyboard support." },
  { name: "Rodrigo Aguilar", role: "Creator, TailwindAwesome", src: "https://i.pinimg.com/736x/d9/7f/aa/d97faa4ca82603ea39b68b534f63b89a.jpg", text: "My favourite place to start a new page." },
];
const row2 = [
  { name: "Yves Kakume", role: "Frontend Developer", text: "I rebuilt our landing page in a day." },
  { name: "Khatab Wedaa", role: "Designer", text: "It looks good before I touch it." },
  { name: "Oketa Fred", role: "Full-stack Developer", text: "The docs show real examples." },
  { name: "Eric Ampire", role: "Mobile Developer", text: "Readable code and no surprises." },
];

function Row({ items, direction, label }: { items: { name: string; role: string; text: string; src?: string }[]; direction: "left" | "right"; label: string }) {
  return (
    <TestimonialMarquee direction={direction} speed={35} label={label}>
      {items.map((r) => (
        <TestimonialCard key={r.name} className="w-72 shrink-0">
          <TestimonialQuote>{r.text}</TestimonialQuote>
          <TestimonialAuthor name={r.name} role={r.role} src={r.src} size="sm" />
        </TestimonialCard>
      ))}
    </TestimonialMarquee>
  );
}

export default function TestimonialMarqueeDemo() {
  return (
    <Testimonial className="overflow-hidden">
      <TestimonialHeader as="div" title="What people say" description="Hover or focus a row to stop it." />
      <div className="flex flex-col gap-4">
        <Row items={row1} direction="left" label="Reviews, row one" />
        <Row items={row2} direction="right" label="Reviews, row two" />
      </div>
    </Testimonial>
  );
}
