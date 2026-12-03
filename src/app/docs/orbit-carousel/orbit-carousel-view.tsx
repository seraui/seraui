"use client";

import { OrbitCarousel, type OrbitCarouselItem } from "./orbit-carousel";

const team: OrbitCarouselItem[] = [
  {
    title: "Albert Einstein",
    subtitle: "Theoretical Physicist",
    meta: "einstein@example.com",
    description: "Developed the theory of relativity.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/330px-Albert_Einstein_Head.jpg",
  },
  {
    title: "Isaac Newton",
    subtitle: "Physicist & Mathematician",
    meta: "newton@example.com",
    description: "Formulated the laws of motion and gravity.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/330px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg",
  },
  {
    title: "Marie Curie",
    subtitle: "Physicist & Chemist",
    meta: "curie@example.com",
    description: "Pioneered research on radioactivity.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c1920.jpg/330px-Marie_Curie_c1920.jpg",
  },
  {
    title: "Nikola Tesla",
    subtitle: "Inventor & Engineer",
    meta: "tesla@example.com",
    description: "Advanced alternating current power systems.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/N.Tesla.JPG/330px-N.Tesla.JPG",
  },
  {
    title: "Charles Darwin",
    subtitle: "Naturalist & Biologist",
    meta: "darwin@example.com",
    description: "Explained evolution by natural selection.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Charles_Darwin_seated_crop.jpg/330px-Charles_Darwin_seated_crop.jpg",
  },
  {
    title: "Galileo Galilei",
    subtitle: "Astronomer & Physicist",
    meta: "galileo@example.com",
    description: "Made the first telescopic observations of the sky.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff/lossy-page1-330px-Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff.jpg",
  },
  {
    title: "Stephen Hawking",
    subtitle: "Theoretical Physicist",
    meta: "hawking@example.com",
    description: "Studied black holes and cosmology.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Stephen_Hawking.StarChild.jpg/330px-Stephen_Hawking.StarChild.jpg",
  },
  {
    title: "Richard Feynman",
    subtitle: "Theoretical Physicist",
    meta: "feynman@example.com",
    description: "Shaped quantum electrodynamics.",
    image:
      "https://upload.wikimedia.org/wikipedia/en/thumb/4/42/Richard_Feynman_Nobel.jpg/330px-Richard_Feynman_Nobel.jpg",
  },
];

export default function OrbitCarouselView() {
  return (
    <div className="flex w-full items-center justify-center py-6">
      <OrbitCarousel items={team} label="Famous scientists" />
    </div>
  );
}
