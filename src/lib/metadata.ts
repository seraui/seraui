import type { Metadata } from "next";

export const allKeywords = [
  "shadcn/ui components",
  "shadcn registry",
  "shadcn blocks",
  "animated shadcn components",
  "animated React components",
  "React text effects",
  "React background effects",
  "landing page sections",
  "hero section component",
  "pricing section component",
  "login form component",
  "Tailwind CSS v4 components",
  "Next.js components",
  "open source UI components",
  "UI library from Bangladesh",
];

export const metadata: Metadata = {
  title:
    "Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source",
  description:
    "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
  keywords: allKeywords,
  authors: [{ name: "Sera UI Team", url: "https://github.com/seraui" }],
  creator: "Sera UI",
  publisher: "Sera UI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://seraui.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source",
    description:
      "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
    url: "https://seraui.com",
    siteName: "Sera UI",
    images: [
      {
        url: "https://seraui.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source",
        type: "image/png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sera UI: Animated shadcn/ui Components & Blocks, Free & Open Source",
    description:
      "Open-source shadcn/ui registry of animated components, text effects, backgrounds and landing page sections. Install with the shadcn CLI. Built with Tailwind and Motion.",
    images: ["https://seraui.com/og-image.png"],
    creator: "@sera_ui",
    site: "@sera_ui",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "y3qEBdgYG32ZoXRsNqWxh6QgyxhQ337zoKpLwmb_dic",
  },
  category: "technology",
  classification: "React Component Library",
};
