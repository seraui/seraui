"use client";

import { Testimonial, TestimonialAuthor, TestimonialCard, TestimonialGrid, TestimonialHeader, TestimonialQuote } from "../testimonial";

const reviews = [
  { name: "Rodrigo Aguilar", role: "Creator, TailwindAwesome", src: "https://i.pinimg.com/736x/d9/7f/aa/d97faa4ca82603ea39b68b534f63b89a.jpg", text: "Short and sweet: it just works." },
  { name: "Yves Kakume", role: "Frontend Developer", text: "I rebuilt our landing page in a day. The pieces fit together the way I expected, and I could change anything because the code is mine." },
  { name: "Khatab Wedaa", role: "Designer", text: "Finally a library that looks good before I touch it." },
  { name: "Oketa Fred", role: "Full-stack Developer", text: "The docs show real examples, not only props. I found what I needed in a minute and the accessibility notes helped me test with a keyboard." },
  { name: "Eric Ampire", role: "Mobile Developer", text: "Clean code, readable names, and no surprises." },
  { name: "Joseph Kitheka", role: "Indie Hacker", text: "I launched my side project with these components. Nobody asked what I used, they only said it looked professional, and that is the best result I could ask for." },
];

export default function TestimonialMasonry() {
  return (
    <Testimonial>
      <TestimonialHeader as="div" title="Wall of love" description="Reviews of different lengths fit together without gaps." />
      <TestimonialGrid variant="masonry" columns={3}>
        {reviews.map((r) => (
          <TestimonialCard key={r.name}>
            <TestimonialQuote>{r.text}</TestimonialQuote>
            <TestimonialAuthor name={r.name} role={r.role} src={r.src} />
          </TestimonialCard>
        ))}
      </TestimonialGrid>
    </Testimonial>
  );
}
