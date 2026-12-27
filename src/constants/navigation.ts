type NavigationChild = {
  label: string;
  href: string;
  badge?: string; // Optional badge like "New" or "Updated"
};
type NavigationItem = {
  label: string;
  children: NavigationChild[];
};

export const navigation: NavigationItem[] = [
  {
    label: "Getting Started",
    children: [
      { label: "Introduction", href: "/docs" },
      {
        label: "Installation",
        href: "/docs/installation",
        badge: "Updated",
      },
      { label: "Use with AI", href: "/docs/ai", badge: "New" },
    ],
  },
  {
    label: "Buttons & Actions",
    children: [
      { label: "Basic Button", href: "/docs/button" },
      { label: "Interactive Button", href: "/docs/interactive-button" },
      { label: "Glow Button", href: "/docs/glow-button", badge: "New" },
      { label: "Shimmer Button", href: "/docs/shimmer" },
      {
        label: "Liquid Glass Button",
        href: "/docs/liquid-glass",
        badge: "New",
      },
      { label: "Copy to Clipboard", href: "/docs/copybutton" },
    ],
  },
  {
    label: "Form Inputs & Controls",
    children: [
      { label: "Search Input", href: "/docs/search" },
      { label: "Password Input", href: "/docs/password" },
      { label: "Radio Buttons", href: "/docs/radio-buttons", badge: "New" },
      { label: "Combo Box", href: "/docs/combo-box", badge: "New" },
      { label: "Multi-Select Dropdown", href: "/docs/multiselector" },
      { label: "Command Prompt", href: "/docs/prompt", badge: "Updated" },
      { label: "Volume Slider", href: "/docs/volume-slider", badge: "New" },
      { label: "Star Rating", href: "/docs/rating", badge: "New" },
      { label: "Love React", href: "/docs/love-react", badge: "New" },
      { label: "Pattern Lock", href: "/docs/pattern-lock", badge: "New" },
      { label: "Newsletter Signup", href: "/docs/waitlist" },
    ],
  },
  {
    label: "Badges & Feedback",
    children: [
      { label: "Status Badge", href: "/docs/badge" },
      { label: "Animated Badge", href: "/docs/animatedbadge", badge: "New" },
      {
        label: "Verify Badge",
        href: "/docs/verify-badge",
        badge: "New",
      },
      { label: "Progress Bar", href: "/docs/progress", badge: "New" },
      { label: "Loading Spinners", href: "/docs/loaders" },
      { label: "Toast Notification", href: "/docs/toast" },
      {
        label: "Announcement Banner",
        href: "/docs/announcement",
        badge: "New",
      },
    ],
  },
  {
    label: "Overlays & Disclosure",
    children: [
      { label: "Modal Dialog", href: "/docs/modal", badge: "New" },
      { label: "Slide-out Drawer", href: "/docs/drawer" },
      { label: "Dropdown Menu", href: "/docs/dropdown" },
      { label: "Basic Accordion", href: "/docs/accordion" },
      { label: "Fancy Accordion", href: "/docs/accordion-last" },
      {
        label: "Gradient Accordion",
        href: "/docs/gradient-accordion",
        badge: "New",
      },
    ],
  },
  {
    label: "Cards",
    children: [
      { label: "Basic Card", href: "/docs/card" },
      { label: "Gradient Card", href: "/docs/gradient" },
      { label: "Spotlight Card", href: "/docs/spotlightcard" },
      { label: "Magic Card Effect", href: "/docs/magic" },
      { label: "3D Card", href: "/docs/threed-card", badge: "New" },
      { label: "Code Profile Card", href: "/docs/codeprofile" },
      { label: "Team Member Card", href: "/docs/teammember" },
      { label: "Portfolio Showcase", href: "/docs/portfolio" },
      { label: "Glitch Vault Card", href: "/docs/glitchvault" },
      { label: "Amazon Gift Card", href: "/docs/amazongift" },
      { label: "NFT Marketplace Card", href: "/docs/nftmarketplace" },
    ],
  },
  {
    label: "Navigation & Layout",
    children: [
      { label: "Basic Tabs", href: "/docs/tabs" },
      { label: "Classic Tabs", href: "/docs/tabs-classic" },
      { label: "Fancy Tabs", href: "/docs/tabs-fancy" },
      { label: "Dock-style Tabs", href: "/docs/doctabs" },
      { label: "App Dock", href: "/docs/dock" },
      { label: "Bento Grid Layout", href: "/docs/bento-grid" },
      { label: "Masonry Grid", href: "/docs/masonary" },
      { label: "Section Divider", href: "/docs/divider" },
      { label: "Timeline Components", href: "/docs/timeline", badge: "New" },
      { label: "File Tree Explorer", href: "/docs/filetree" },
    ],
  },
  {
    label: "Carousels & Marquee",
    children: [
      { label: "Carousel", href: "/docs/carousel" },
      { label: "Image Swiper Carousel", href: "/docs/imageswiper" },
      {
        label: "Orbiting Carousel",
        href: "/docs/orbit-carousel",
        badge: "New",
      },
      { label: "3D Carousel", href: "/docs/3d-carousel", badge: "New" },
      { label: "Marquee Scroller", href: "/docs/marquee" },
    ],
  },
  {
    label: "Text Effects",
    children: [
      { label: "Text Animation", href: "/docs/text" },
      { label: "Text Reveal Effect", href: "/docs/textreveal" },
      {
        label: "Random Text Reveal",
        href: "/docs/randomtextreveal",
        badge: "New",
      },
      { label: "Flip Words Animation", href: "/docs/flipwords" },
      { label: "Aurora Text Effect", href: "/docs/aurora" },
      {
        label: "Light Curtain Text",
        href: "/docs/light-curtain-text",
        badge: "New",
      },
      { label: "Sparkles Text", href: "/docs/sparklestext" },
      {
        label: "Text Highlighter",
        href: "/docs/text-highlighter",
        badge: "New",
      },
      { label: "Fuzzy Text Effect", href: "/docs/fuzzy" },
      { label: "Decrypting Text", href: "/docs/decrypting" },
      { label: "Letter Glitch Effect", href: "/docs/letter-glitch" },
      { label: "Noise Text", href: "/docs/noisetext", badge: "New" },
      { label: "Curved Text", href: "/docs/curved-text", badge: "New" },
      { label: "Number Ticker Counter", href: "/docs/ticker" },
      { label: "Resize Handle Text", href: "/docs/resize-handle" },
      { label: "Kbd Text", href: "/docs/kbd", badge: "New" },
      { label: "Video Text Overlay", href: "/docs/video-text" },
    ],
  },
  {
    label: "Backgrounds & Effects",
    children: [
      { label: "Moving Grid Background", href: "/docs/moving-grid" },
      { label: "Infinite Grid", href: "/docs/infinite-grid" },
      { label: "Noise Background", href: "/docs/noise", badge: "New" },
      { label: "Falling Glitch Effect", href: "/docs/falling-glitch" },
      { label: "Glow Line Effect", href: "/docs/glowline" },
      { label: "Orbiting Circles Animation", href: "/docs/orbits" },
      { label: "Orbiting Skills", href: "/docs/orbiting" },
      { label: "Network Visualization", href: "/docs/network" },
    ],
  },
  {
    label: "Retro Components",
    children: [
      { label: "Retro-style Button", href: "/docs/retro-button" },
      { label: "Retro-style Card", href: "/docs/retro-card" },
      {
        label: "Retro-style Accordion",
        href: "/docs/retro-style-accordion",
        badge: "New",
      },
      {
        label: "Retro-style Form",
        href: "/docs/retro-style-form",
        badge: "New",
      },
    ],
  },
  {
    label: "Authentication",
    children: [
      { label: "Login Form", href: "/docs/login" },
      { label: "Sign Up Form", href: "/docs/signin" },
      { label: "Forgot Password Form", href: "/docs/forgotpassword" },
      { label: "Two-Step Verification", href: "/docs/twostep" },
    ],
  },
  {
    label: "Website Sections",
    children: [
      { label: "Navigation Header", href: "/docs/navbar" },
      { label: "Hero Section", href: "/docs/hero" },
      { label: "Pricing Section", href: "/docs/pricing", badge: "New" },
      { label: "Testimonial Section", href: "/docs/testimonial" },
      { label: "FAQ Section", href: "/docs/faq", badge: "New" },
      { label: "Video Gallery", href: "/docs/video-gallery", badge: "New" },
      { label: "Footer Section", href: "/docs/footer", badge: "New" },
    ],
  },
  {
    label: "Tools & Utilities",
    children: [
      { label: "SVG Icon Library", href: "/docs/svg-icons" },
      { label: "Color Palette", href: "/docs/colorpalette" },
      { label: "Gradient Generator", href: "/docs/gradientgen" },
      { label: "Pattern Collection", href: "/docs/pattern" },
      { label: "HTML Code Runner", href: "/docs/html-code" },
    ],
  },
];

type TopNavigationItem = {
  label: string;
  href: string;
  /** Sidebar groups this link stands for. It is shown as active on every page in them. */
  groups?: string[];
};

export const topNavigation: TopNavigationItem[] = [
  { label: "Components", href: "/docs" },
  {
    label: "Sections",
    href: "/docs/hero",
    groups: ["Website Sections", "Authentication"],
  },
  {
    label: "Effects",
    href: "/docs/text",
    groups: ["Text Effects", "Backgrounds & Effects"],
  },
  { label: "AI", href: "/docs/ai" },
];

/** The header link for a page. Docs pages outside the other links count as Components. */
export function getActiveTopLink(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, "");
  if (path !== "/docs" && !path.startsWith("/docs/")) return undefined;

  const group = navigation.find((item) =>
    item.children.some((child) => child.href === path)
  )?.label;

  const match = topNavigation.find(
    (item) =>
      item.href === path || (group !== undefined && item.groups?.includes(group))
  );
  return (match ?? topNavigation[0]).href;
}
