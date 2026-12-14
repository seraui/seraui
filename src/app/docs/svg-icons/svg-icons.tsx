"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------- Icon data -------------------------------- */
// Every icon is drawn on a 24 x 24 grid with a stroke, and is a list of path
// strings. Nothing is loaded from the network, so the library always works.

const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const rect = (x: number, y: number, w: number, h: number, r = 0) => (r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z` : `M${x} ${y}h${w}v${h}h${-w}z`);

export const iconData = {
  // Arrows
  "arrow-up": ["M12 19V5M5 12l7-7 7 7"],
  "arrow-down": ["M12 5v14M19 12l-7 7-7-7"],
  "arrow-left": ["M19 12H5M12 19l-7-7 7-7"],
  "arrow-right": ["M5 12h14M12 5l7 7-7 7"],
  "chevron-up": ["m18 15-6-6-6 6"],
  "chevron-down": ["m6 9 6 6 6-6"],
  "chevron-left": ["m15 18-6-6 6-6"],
  "chevron-right": ["m9 18 6-6-6-6"],
  "chevrons-up-down": ["m7 15 5 5 5-5M7 9l5-5 5 5"],
  "corner-down-right": ["m15 10 5 5-5 5M4 4v7a4 4 0 0 0 4 4h12"],
  refresh: ["M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5"],
  "external-link": ["M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"],
  maximize: ["M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"],
  // Actions
  plus: ["M5 12h14M12 5v14"],
  minus: ["M5 12h14"],
  x: ["M18 6 6 18M6 6l12 12"],
  check: ["M20 6 9 17l-5-5"],
  "check-circle": [circle(12, 12, 10), "m9 12 2 2 4-4"],
  "x-circle": [circle(12, 12, 10), "m15 9-6 6M9 9l6 6"],
  "alert-circle": [circle(12, 12, 10), "M12 8v4M12 16h.01"],
  "alert-triangle": ["m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01"],
  info: [circle(12, 12, 10), "M12 16v-4M12 8h.01"],
  "help-circle": [circle(12, 12, 10), "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"],
  search: [circle(11, 11, 8), "m21 21-4.3-4.3"],
  trash: ["M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"],
  edit: ["M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"],
  copy: [rect(8, 8, 14, 14, 2), "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"],
  download: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"],
  upload: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"],
  share: ["M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"],
  save: ["M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8"],
  filter: ["M22 3H2l8 9.46V19l4 2v-8.54z"],
  menu: ["M4 6h16M4 12h16M4 18h16"],
  "more-horizontal": [circle(12, 12, 1), circle(19, 12, 1), circle(5, 12, 1)],
  "more-vertical": [circle(12, 12, 1), circle(12, 5, 1), circle(12, 19, 1)],
  sliders: ["M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"],
  power: ["M18.36 6.64a9 9 0 1 1-12.73 0M12 2v10"],
  "log-in": ["M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"],
  "log-out": ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"],
  // Interface
  home: ["m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"],
  user: [circle(12, 7, 4), "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"],
  users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", circle(9, 7, 4), "M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"],
  bell: ["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"],
  mail: [rect(2, 4, 20, 16, 2), "m22 7-10 5L2 7"],
  phone: ["M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"],
  calendar: [rect(3, 4, 18, 18, 2), "M16 2v4M8 2v4M3 10h18"],
  clock: [circle(12, 12, 10), "M12 6v6l4 2"],
  "map-pin": ["M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0", circle(12, 10, 3)],
  lock: [rect(3, 11, 18, 11, 2), "M7 11V7a5 5 0 0 1 10 0v4"],
  unlock: [rect(3, 11, 18, 11, 2), "M7 11V7a5 5 0 0 1 9.9-1"],
  eye: ["M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7", circle(12, 12, 3)],
  "eye-off": ["M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20"],
  heart: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"],
  star: ["m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"],
  bookmark: ["m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"],
  "thumbs-up": ["M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"],
  message: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  send: ["m22 2-7 20-4-9-9-4zM22 2 11 13"],
  link: ["M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"],
  paperclip: ["m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"],
  tag: ["M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01"],
  flag: ["M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"],
  award: [circle(12, 8, 6), "M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"],
  smile: [circle(12, 12, 10), "M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"],
  // Media
  image: [rect(3, 3, 18, 18, 2), circle(9, 9, 2), "m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"],
  camera: ["M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z", circle(12, 13, 3)],
  video: [rect(2, 6, 14, 12, 2), "m22 8-6 4 6 4z"],
  play: ["m6 3 14 9-14 9z"],
  pause: [rect(6, 4, 4, 16), rect(14, 4, 4, 16)],
  music: ["M9 18V5l12-2v13", circle(6, 18, 3), circle(18, 16, 3)],
  mic: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3"],
  volume: ["M11 5 6 9H2v6h4l5 4zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"],
  // Files and code
  file: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v6h6"],
  folder: ["M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"],
  code: ["m16 18 6-6-6-6M8 6l-6 6 6 6"],
  terminal: ["m4 17 6-6-6-6M12 19h8"],
  database: ["M3 5a9 3 0 0 0 18 0 9 3 0 0 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"],
  globe: [circle(12, 12, 10), "M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],
  wifi: ["M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"],
  cloud: ["M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"],
  printer: ["M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"],
  layers: ["m12 2 10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5"],
  box: ["M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.3 7 12 12l8.7-5M12 22V12"],
  layout: [rect(3, 3, 18, 18, 2), "M3 9h18M9 21V9"],
  grid: [rect(3, 3, 7, 7), rect(14, 3, 7, 7), rect(14, 14, 7, 7), rect(3, 14, 7, 7)],
  list: ["M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"],
  // Nature, shopping, data
  sun: [circle(12, 12, 4), "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"],
  moon: ["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"],
  zap: ["M13 2 3 14h9l-1 8 10-12h-9z"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
  key: [circle(7.5, 15.5, 5.5), "m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"],
  "shopping-bag": ["M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"],
  "credit-card": [rect(1, 4, 22, 16, 2), "M1 10h22"],
  gift: [rect(3, 8, 18, 4, 1), "M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"],
  "trending-up": ["m22 7-8.5 8.5-5-5L2 17M16 7h6v6"],
  "bar-chart": ["M12 20V10M18 20V4M6 20v-4"],
  "pie-chart": ["M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z"],
  compass: [circle(12, 12, 10), "m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"],
  target: [circle(12, 12, 10), circle(12, 12, 6), circle(12, 12, 2)],
  lightbulb: ["M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"],
  coffee: ["M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2M10 2v2M14 2v2"],
  battery: [rect(2, 7, 16, 10, 2), "M22 11v2"],
} satisfies Record<string, string[]>;

export type IconName = keyof typeof iconData;
export const iconNames = Object.keys(iconData) as IconName[];

/* ---------------------------------- Icon ----------------------------------- */

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** Width and height in pixels. */
  size?: number;
  strokeWidth?: number;
  /** A text for screen readers. Without it the icon is hidden from them. */
  title?: string;
}

/** One icon. It uses `currentColor`, so it takes the colour of the text around it. */
export function Icon({ name, size = 24, strokeWidth = 2, title, className, ...props }: IconProps) {
  const paths = iconData[name];
  if (!paths) return null;
  return (
    <svg
      data-slot="icon"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("shrink-0", className)}
      {...props}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/** The `<svg>` markup of an icon, to paste into HTML or a design tool. */
export function iconToSvg(name: IconName, { size = 24, strokeWidth = 2 }: { size?: number; strokeWidth?: number } = {}) {
  const paths = iconData[name];
  if (!paths) return "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${paths.map((d) => `  <path d="${d}" />`).join("\n")}\n</svg>`;
}

/* -------------------------------- IconLibrary ------------------------------ */

export type CopyFormat = "svg" | "jsx" | "name";

export interface IconLibraryProps extends React.HTMLAttributes<HTMLElement> {
  /** Show only these icons. */
  names?: IconName[];
  defaultSize?: number;
  defaultStrokeWidth?: number;
  defaultFormat?: CopyFormat;
  /** Show the search box. */
  searchable?: boolean;
  /** Show the size, stroke and copy-format controls. */
  showControls?: boolean;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.cssText = "position:fixed;left:-9999px";
    document.body.appendChild(t);
    t.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      document.body.removeChild(t);
    }
  }
}

const field =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

/** A searchable grid of icons. Press an icon to copy it as SVG, as a JSX line, or as its name. */
export function IconLibrary({ names = iconNames, defaultSize = 24, defaultStrokeWidth = 2, defaultFormat = "svg", searchable = true, showControls = true, className, ...props }: IconLibraryProps) {
  const id = React.useId();
  const [query, setQuery] = React.useState("");
  const [size, setSize] = React.useState(defaultSize);
  const [stroke, setStroke] = React.useState(defaultStrokeWidth);
  const [format, setFormat] = React.useState<CopyFormat>(defaultFormat);
  const [copied, setCopied] = React.useState<string | null>(null);
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const q = query.trim().toLowerCase().replace(/\s+/g, "-");
  const shown = names.filter((n) => !q || n.includes(q));

  const textFor = (n: IconName) => (format === "svg" ? iconToSvg(n, { size, strokeWidth: stroke }) : format === "jsx" ? `<Icon name="${n}"${size !== 24 ? ` size={${size}}` : ""}${stroke !== 2 ? ` strokeWidth={${stroke}}` : ""} />` : n);

  const copy = async (n: IconName) => {
    if (!(await copyText(textFor(n)))) return;
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setCopied(n);
    copyTimerRef.current = setTimeout(() => {
      copyTimerRef.current = null;
      setCopied((c) => (c === n ? null : c));
    }, 1500);
  };

  const pill = (on: boolean) => cn("h-8 cursor-pointer rounded-full border px-3 text-sm outline-none transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring/50", on ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:bg-muted [@media(hover:hover)]:hover:text-foreground");

  return (
    <section data-slot="icon-library" className={cn("@container/icons w-full text-foreground", className)} {...props}>
      <div className="mx-auto w-full max-w-6xl space-y-5 p-4 @2xl/icons:p-6">
        {(searchable || showControls) && (
          <div className="grid gap-4 @3xl/icons:grid-cols-[minmax(0,1fr)_auto] @3xl/icons:items-end">
            {searchable && (
              <div className="space-y-1.5">
                <label htmlFor={`${id}-q`} className="text-sm font-medium">Search icons</label>
                <input id={`${id}-q`} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try arrow, user or chart…" autoComplete="off" className={field} />
              </div>
            )}
            {showControls && (
              <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
                <div className="space-y-1.5">
                  <label htmlFor={`${id}-size`} className="flex justify-between gap-3 text-sm font-medium">Size <span className="tabular-nums text-muted-foreground">{size}px</span></label>
                  <input id={`${id}-size`} type="range" min={16} max={48} step={2} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-32 cursor-pointer accent-primary" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor={`${id}-stroke`} className="flex justify-between gap-3 text-sm font-medium">Stroke <span className="tabular-nums text-muted-foreground">{stroke}</span></label>
                  <input id={`${id}-stroke`} type="range" min={1} max={3} step={0.25} value={stroke} onChange={(e) => setStroke(Number(e.target.value))} className="w-32 cursor-pointer accent-primary" />
                </div>
                <div role="group" aria-label="Copy as" className="flex items-center gap-2">
                  <span className="text-sm font-medium">Copy as</span>
                  {([["svg", "SVG"], ["jsx", "JSX"], ["name", "Name"]] as const).map(([k, label]) => (
                    <button key={k} type="button" aria-pressed={format === k} onClick={() => setFormat(k)} className={pill(format === k)}>{label}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <p role="status" className="text-sm text-muted-foreground">
          {copied ? `${copied} copied as ${format.toUpperCase()}` : `${shown.length} ${shown.length === 1 ? "icon" : "icons"}. Press an icon to copy it.`}
        </p>

        {shown.length === 0 ? (
          <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">No icons match “{query}”.</p>
        ) : (
          <ul role="list" className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2 p-0">
            {shown.map((n) => (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => copy(n)}
                  aria-label={`Copy ${n}`}
                  className="group flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border bg-card p-2 text-card-foreground outline-none transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-ring/50 [@media(hover:hover)]:hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)]:motion-reduce:hover:translate-y-0"
                >
                  <span className="flex flex-1 items-center justify-center">
                    <Icon name={n} size={size} strokeWidth={stroke} />
                  </span>
                  <span className={cn("w-full truncate text-center text-[11px]", copied === n ? "font-medium text-primary" : "text-muted-foreground")}>{copied === n ? "Copied" : n}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default IconLibrary;
