export type TestimonialItem = {
  name: string;
  title: string;
  /** Word for word. Do not edit. */
  text: string;
  /** File name in public/images/testimonials, without the extension. */
  photo: string;
};

/** Always shown. */
export const featuredTestimonials: TestimonialItem[] = [
  {
    name: "OrcDev",
    title: "Software Engineer & YouTuber",
    text: "You’re killing it! Keep up the good work! ⚔️",
    photo: 'orcdev',
  },
  {
    name: "Sidharth Baby",
    title: "Full Stack Developer",
    text: "This looks awesome , Love how clean and modern the components are , definitely a great resource for speeding up UI development.Thanks for sharing this.",
    photo: 'sidharth-baby',
  },
  {
    name: "MD Samin Yesser Nuhas",
    title: "Website Designer",
    text: "Open-source libraries like this are such time-savers. I’ve spent hours customizing components from scratch before… tools like this make projects smoother and more polished.",
    photo: 'samin-yesser-nuhas',
  },
  {
    name: "Md Mobashirul Alam Seam",
    title: "Frontend Developer",
    text: "Absolutely amazing. I explored the whole library on my first visit to their website. Each component gives the feeling that, It's just what I'm looking for. I'm very excited to use it.",
    photo: 'mobashirul-alam-seam',
  },
  {
    name: "Abdullah Al Rakib",
    title: "Full-Stack developer",
    text: "I have been watching this project from the early versions, loving the improvement, brother.",
    photo: 'abdullah-al-rakib',
  },
  {
    name: "Md Sinikdho Mahmud",
    title: "Web Developer",
    text: "Sera UI truly lives up to its name—it's the best in both design and performance.\nThe UI components are next-level and incredibly good-looking.\nIn one word: outstanding! I'm using Sera UI in my projects, and it’s working perfectly.",
    photo: 'sinikdho-mahmud',
  },
];

/** Shown after "Show more". */
export const moreTestimonials: TestimonialItem[] = [
  {
    name: "Ikram Sarkar",
    title: "Web Developer",
    text: "Sera UI is really good! I have used many websites with Sera UI and it’s always very helpful. The design is clean and user-friendly.",
    photo: 'ikram-sarkar',
  },
  {
    name: "Sehab Ahmed",
    title: "Full Stack Developer",
    text: "I’m speechless. This site is extraordinary! I’m truly surprised after visiting it. It’s so good means so good. I have no words to describe it.",
    photo: 'sehab-ahmed',
  },
  {
    name: "Jakaria Ahmed",
    title: "Web Designer",
    text: "Sera UI is truly amazing! 🎉\nThe interface is clean, the color scheme is pleasant to the eyes, and the navigation feels super smooth. I especially love the user-friendly design—it’s easy for even new users to get comfortable quickly.\nIn the future, adding a dark mode and more customization options could make it even more powerful.\nKudos to the team for such an impressive work. 🙌",
    photo: 'jakaria-ahmed',
  },
  {
    name: "Tanvir Ahmmed",
    title: "Junior Front -End Web",
    text: "Such a beautifully UI component library for React.js. 💕",
    photo: 'tanvir-ahmmed',
  },
  {
    name: "Ornella Gigante",
    title: "Fullstack Developer",
    text: "This is amazing and so useful!! Tysm for sharing this and congrats Zane Whitaker ♻!! Great job! ✨",
    photo: 'ornella-gigante',
  },
  {
    name: "Rashel Hossen",
    title: "Full Stack Developer",
    text: "I have been following your work for a considerable period, as have my colleagues, including international software engineers. It is regrettable that we have not had the opportunity to connect earlier. Otherwise, we would have welcomed the chance for engaging discussions with you. We hold your SeraUi in high regard and intend to incorporate it into our work. I am particularly fond of it myself. I hope that we can have a pleasant conversation in the future.",
    photo: 'rashel-hossen',
  },
  {
    name: "AL Shahed",
    title: "Web Developer",
    text: "Sera UI is simply outstanding! ✨ The website looks clean and modern, and it’s super easy to use. Every component feels like exactly what I was looking for. As an open-source library, it not only saves time but also makes projects more polished and professional. Truly a great resource for developers. Huge thanks to the team—please keep up the amazing work!",
    photo: 'al-shahed',
  },
];
