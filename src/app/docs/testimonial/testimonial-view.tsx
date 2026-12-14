"use client";

import { Testimonial, TestimonialAuthor, TestimonialCard, TestimonialGrid, TestimonialHeader, TestimonialQuote, TestimonialRating } from "./testimonial";

const reviews = [
  { name: "Shekinah Tshikulila", role: "Software Engineer", rating: 5, src: "https://i.pinimg.com/736x/6f/a3/6a/6fa36aa2c367da06b2a4c8ae1cf9ee02.jpg", text: "The components are clean and easy to read. I copied one into my project and it matched my theme straight away." },
  { name: "Jonathan Yombo", role: "Software Engineer", rating: 5, tone: "inverted" as const, src: "https://i.pinimg.com/736x/89/4e/16/894e16749bb2800527958cf7813b998e.jpg", text: "No extra packages to install. That alone saved me an afternoon of fixing versions, and everything just worked." },
  { name: "Yucel Farukşahan", role: "Creator, Tailkits", rating: 4.5, src: "https://i.pinimg.com/736x/5a/ac/66/5aac6619a8b81993b10be58fbded3951.jpg", text: "Good defaults, good keyboard support, and the dark mode is right without any changes." },
];

export default function TestimonialView() {
  return (
    <Testimonial>
      <TestimonialHeader as="div" title="Loved by developers" description="Teams use Sera UI to ship interfaces faster, without fighting their tools." />
      <TestimonialGrid columns={3}>
        {reviews.map((r) => (
          <TestimonialCard key={r.name} tone={r.tone}>
            <TestimonialRating value={r.rating} />
            <TestimonialQuote>{r.text}</TestimonialQuote>
            <TestimonialAuthor name={r.name} role={r.role} src={r.src} />
          </TestimonialCard>
        ))}
      </TestimonialGrid>
    </Testimonial>
  );
}
