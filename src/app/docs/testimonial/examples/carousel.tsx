"use client";

import { Testimonial, TestimonialAuthor, TestimonialCarousel, TestimonialQuote, TestimonialRating } from "../testimonial";

const reviews = [
  { name: "Shekinah Tshikulila", role: "Software Engineer", src: "https://i.pinimg.com/736x/6f/a3/6a/6fa36aa2c367da06b2a4c8ae1cf9ee02.jpg", text: "It feels like a library that was made by someone who builds real products." },
  { name: "Jonathan Yombo", role: "Software Engineer", src: "https://i.pinimg.com/736x/89/4e/16/894e16749bb2800527958cf7813b998e.jpg", text: "Everything I copy works the first time, and I can still change every detail." },
  { name: "Yucel Farukşahan", role: "Creator, Tailkits", src: "https://i.pinimg.com/736x/5a/ac/66/5aac6619a8b81993b10be58fbded3951.jpg", text: "The keyboard and screen reader support is better than in most paid kits." },
];

export default function TestimonialCarouselDemo() {
  return (
    <Testimonial>
      <div className="mx-auto max-w-3xl">
        <TestimonialCarousel autoPlay={6000}>
          {reviews.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-6 px-4 py-6 text-center">
              <TestimonialRating value={5} />
              <TestimonialQuote large>{r.text}</TestimonialQuote>
              <TestimonialAuthor name={r.name} role={r.role} src={r.src} size="lg" />
            </div>
          ))}
        </TestimonialCarousel>
      </div>
    </Testimonial>
  );
}
