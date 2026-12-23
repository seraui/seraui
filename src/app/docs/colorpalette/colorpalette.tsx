"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ------------------------------ Colour maths ------------------------------ */
// Small and exact enough for palettes. No colour library is needed.

export type Harmony = "shades" | "complementary" | "split" | "analogous" | "triadic" | "tetradic";
export type ColorFormat = "hex" | "rgb" | "hsl";

type RGB = [number, number, number];
type HSL = [number, number, number];

/** Reads `#abc`, `#aabbcc`, `abc` or `aabbcc`. Returns null when it is not a colour. */
export function parseHex(input: string): string | null {
  const v = input.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(v)) return `#${v.split("").map((c) => c + c).join("")}`.toUpperCase();
  if (/^[0-9a-f]{6}$/i.test(v)) return `#${v}`.toUpperCase();
  return null;
}

const hexToRgb = (hex: string): RGB => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
const rgbToHex = ([r, g, b]: RGB) => `#${[r, g, b].map((n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0")).join("")}`.toUpperCase();

function rgbToHsl([r, g, b]: RGB): HSL {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const l = (max + min) / 2;
  if (d === 0) return [0, 0, l * 100];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s * 100, l * 100];
}

function hslToRgb([h, s, l]: HSL): RGB {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

const hslToHex = (hsl: HSL) => rgbToHex(hslToRgb(hsl));

function luminance([r, g, b]: RGB) {
  const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** WCAG contrast ratio between two hex colours, from 1 to 21. */
export function contrastRatio(a: string, b: string) {
  const la = luminance(hexToRgb(a)), lb = luminance(hexToRgb(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export interface Swatch {
  name: string;
  hex: string;
  rgb: string;
  hsl: string;
  /** The better text colour on this swatch. */
  text: "#FFFFFF" | "#111111";
  /** Contrast of that text colour on the swatch. */
  contrast: number;
}

export interface PaletteGroup {
  label: string;
  swatches: Swatch[];
}

function makeSwatch(name: string, hex: string): Swatch {
  const [r, g, b] = hexToRgb(hex);
  const [h, s, l] = rgbToHsl([r, g, b]);
  const white = contrastRatio(hex, "#FFFFFF"), dark = contrastRatio(hex, "#111111");
  return { name, hex, rgb: `rgb(${r}, ${g}, ${b})`, hsl: `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`, text: white >= dark ? "#FFFFFF" : "#111111", contrast: Math.max(white, dark) };
}

export const shadeWeights = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const shadeLightness = [97, 93, 85, 75, 64, 54, 45, 36, 27, 19, 11];
const toneLightness = [92, 76, 58, 40, 22];

const harmonyAngles: Record<Exclude<Harmony, "shades">, [string, number][]> = {
  complementary: [["Base", 0], ["Complement", 180]],
  split: [["Base", 0], ["Split A", 150], ["Split B", 210]],
  analogous: [["Left", -30], ["Base", 0], ["Right", 30]],
  triadic: [["Base", 0], ["Triad A", 120], ["Triad B", 240]],
  tetradic: [["Base", 0], ["Tetrad A", 90], ["Tetrad B", 180], ["Tetrad C", 270]],
};

export const harmonyLabels: Record<Harmony, string> = { shades: "Shades", complementary: "Complementary", split: "Split complementary", analogous: "Analogous", triadic: "Triadic", tetradic: "Tetradic" };

/** Builds the palette for a base colour. The base colour itself is always one of the swatches. */
export function generatePalette(baseHex: string, harmony: Harmony): PaletteGroup[] {
  const base = parseHex(baseHex) ?? "#8B5CF6";
  const [h, s, l] = rgbToHsl(hexToRgb(base));

  if (harmony === "shades") {
    // The step closest to the base lightness becomes the base colour, so the scale matches it.
    let closest = 0;
    shadeLightness.forEach((x, i) => { if (Math.abs(x - l) < Math.abs(shadeLightness[closest] - l)) closest = i; });
    const swatches = shadeLightness.map((x, i) => makeSwatch(String(shadeWeights[i]), i === closest ? base : hslToHex([h, s, x])));
    return [{ label: "Shades", swatches }];
  }

  return harmonyAngles[harmony].map(([label, angle]) => {
    const hue = h + angle;
    const sat = Math.max(s, 25);
    const swatches = toneLightness.map((x, i) => makeSwatch(`${label} ${i + 1}`, label === "Base" && i === 2 ? base : hslToHex([hue, sat, x])));
    return { label, swatches };
  });
}


/* ----------------------------- Preset palettes ----------------------------- */

export interface PresetPalette {
  name: string;
  /** Hex colours, in display order. */
  colors: string[];
}

/** Twenty ready-made palettes, for when there is no base colour to start from. */
export const presetPalettes: PresetPalette[] = [
  { name: "Ocean", colors: ["#073B4C", "#0E7C86", "#2AA8A0", "#A7D8D8", "#EAF6F6"] },
  { name: "Forest", colors: ["#1B4332", "#2D6A4F", "#40916C", "#95D5B2", "#D8F3DC"] },
  { name: "Sunset", colors: ["#431407", "#9A3412", "#EA580C", "#F59E0B", "#FDE68A"] },
  { name: "Desert", colors: ["#6B705C", "#A5A58D", "#CB997E", "#DDBEA9", "#FFE8D6"] },
  { name: "Berry", colors: ["#590D22", "#800F2F", "#C9184A", "#FF4D6D", "#FFCCD5"] },
  { name: "Citrus", colors: ["#386641", "#6A994E", "#A7C957", "#F2CC8F", "#F77F00"] },
  { name: "Lavender", colors: ["#3C096C", "#7B2CBF", "#9D4EDD", "#C77DFF", "#E0AAFF"] },
  { name: "Midnight", colors: ["#0B132B", "#1C2541", "#3A506B", "#4CC9F0", "#D9E6EC"] },
  { name: "Coffee", colors: ["#3E2723", "#5D4037", "#8D6E63", "#BCAAA4", "#EFEBE9"] },
  { name: "Mint", colors: ["#064E3B", "#059669", "#34D399", "#A7F3D0", "#ECFDF5"] },
  { name: "Autumn", colors: ["#582F0E", "#7F4F24", "#936639", "#BC6C25", "#DDA15E"] },
  { name: "Coral Reef", colors: ["#1D3557", "#2A9D8F", "#E9C46A", "#F4845F", "#E4572E"] },
  { name: "Arctic", colors: ["#0F2A43", "#256D85", "#7FB3C8", "#CDE6F0", "#F4FAFC"] },
  { name: "Sakura", colors: ["#5E2B4A", "#B56576", "#E5989B", "#FFB4A2", "#FFE5D9"] },
  { name: "Royal", colors: ["#171321", "#3B2E7A", "#6D28D9", "#D4AF37", "#F5EFE0"] },
  { name: "Meadow", colors: ["#1E4620", "#4C956C", "#90C978", "#E9C46A", "#FEFAE0"] },
  { name: "Slate", colors: ["#0F172A", "#334155", "#64748B", "#CBD5E1", "#F8FAFC"] },
  { name: "Peach Sorbet", colors: ["#9C4221", "#DD6B4D", "#F6AD8F", "#FBD9C0", "#FFF3E6"] },
  { name: "Earth", colors: ["#4A3728", "#7A5C3E", "#A67C52", "#8A9A5B", "#E8DCC8"] },
  { name: "Twilight", colors: ["#2B2D5C", "#5E548E", "#9F86C0", "#E0B1CB", "#F2E9E4"] },
];

/** Turns a preset into groups for `ColorPalette` and `exportPalette`. Invalid hex values are skipped. */
export function presetPaletteGroups(preset: PresetPalette): PaletteGroup[] {
  const hexes = preset.colors.map((c) => parseHex(c)).filter((hex): hex is string => hex !== null);
  if (hexes.length === 0) return [];
  return [{ label: preset.name, swatches: hexes.map((hex, i) => makeSwatch(`${preset.name} ${i + 1}`, hex)) }];
}

/* ---------------------------------- Export --------------------------------- */

export type ExportFormat = "css" | "tailwind" | "json";

/** Turns a palette into text to paste into a project. */
export function exportPalette(groups: PaletteGroup[], format: ExportFormat, prefix = "brand"): string {
  const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const key = (g: PaletteGroup, s: Swatch) => (groups.length === 1 ? slug(s.name) : `${slug(g.label)}-${slug(s.name.split(" ").pop() ?? s.name)}`);
  const rows = groups.flatMap((g) => g.swatches.map((s) => [key(g, s), s.hex] as const));
  if (format === "css") return `:root {\n${rows.map(([k, v]) => `  --${prefix}-${k}: ${v};`).join("\n")}\n}`;
  if (format === "tailwind") return `@theme {\n${rows.map(([k, v]) => `  --color-${prefix}-${k}: ${v};`).join("\n")}\n}`;
  return JSON.stringify(Object.fromEntries(rows), null, 2);
}

/* --------------------------------- Helpers --------------------------------- */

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

/** A flag that turns itself off after `ms`, and clears its timer on unmount or re-trigger. */
function useFlash<T>(ms = 1500) {
  const [value, setValue] = React.useState<T | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const flash = React.useCallback((v: T) => {
    clearTimeout(timer.current);
    setValue(v);
    timer.current = setTimeout(() => setValue(null), ms);
  }, [ms]);
  return [value, flash] as const;
}

const field =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20";
const btn =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border bg-background px-3 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:size-4";

const icon = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ShuffleIcon = () => (<svg {...icon}><path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2a4 4 0 0 0 3.3-1.7l5.4-8.6A4 4 0 0 1 16 6h6M2 6h2a4 4 0 0 1 3.6 2.2M22 18h-6a4 4 0 0 1-3.3-1.8" /></svg>);
const CopyIcon = () => (<svg {...icon}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>);
const CheckIcon = () => (<svg {...icon}><path d="m5 12 5 5 9-10" /></svg>);

const swatchGrid = cva("m-0 grid list-none gap-2 p-0", {
  variants: {
    size: {
      sm: "grid-cols-5",
      md: "grid-cols-3 @xl/palette:grid-cols-5 @4xl/palette:grid-cols-6",
    },
  },
  defaultVariants: { size: "md" },
});

/* ------------------------------ ColorPalette ------------------------------ */

export interface ColorPaletteProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** What to show. Use `generatePalette()`, or write your own groups. */
  groups: PaletteGroup[];
  /** Which value a swatch shows and copies. */
  format?: ColorFormat;
  /** Show the contrast badge on each swatch. */
  showContrast?: boolean;
  /** Called after a swatch is copied. */
  onCopy?: (value: string, swatch: Swatch) => void;
}

/** Colour swatches. Each swatch is a button that copies its value. */
export function ColorPalette({ groups, format = "hex", showContrast = true, onCopy, className, ...props }: ColorPaletteProps) {
  const [copied, flash] = useFlash<string>();

  const copy = async (s: Swatch) => {
    const value = s[format];
    if (!(await copyText(value))) return;
    flash(s.hex + s.name);
    onCopy?.(value, s);
  };

  return (
    <div data-slot="color-palette" className={cn("@container/palette w-full space-y-5", className)} {...props}>
      <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>
      {groups.map((g) => (
        <div key={g.label} role="group" aria-label={g.label} className="space-y-2">
          {groups.length > 1 && <p className="text-sm font-medium text-muted-foreground">{g.label}</p>}
          <ul role="list" className={swatchGrid({ size: g.swatches.length > 6 ? "md" : "sm" })}>
            {g.swatches.map((s) => {
              const done = copied === s.hex + s.name;
              return (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => copy(s)}
                    aria-label={`${s.name}, ${s[format]}. Copy`}
                    className="group/swatch flex aspect-square min-h-24 w-full cursor-pointer flex-col justify-between rounded-lg border border-black/10 p-2.5 text-left outline-none transition-transform duration-200 ease-out focus-visible:ring-[3px] focus-visible:ring-ring active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 [@media(hover:hover)]:hover:scale-[1.04]"
                    style={{ backgroundColor: s.hex, color: s.text }}
                  >
                    <span className="flex items-center justify-between text-xs font-semibold">
                      <span>{g.label === "Shades" ? s.name : s.name.split(" ").pop()}</span>
                      <span className={cn("transition-opacity [&_svg]:size-3.5", done ? "opacity-100" : "opacity-0 group-hover/swatch:opacity-100 group-focus-visible/swatch:opacity-100")}>{done ? <CheckIcon /> : <CopyIcon />}</span>
                    </span>
                    <span className="space-y-1">
                      <span className="block break-all font-mono text-[11px] font-semibold leading-tight">{done ? "Copied" : s[format]}</span>
                      {showContrast && (
                        <span className="inline-block rounded-full border px-1.5 text-[10px] font-medium" style={{ borderColor: "currentColor" }}>
                          {s.contrast >= 7 ? "AAA" : s.contrast >= 4.5 ? "AA" : s.contrast >= 3 ? "AA Large" : "Low"} {s.contrast.toFixed(1)}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------- ColorPaletteGenerator ------------------------- */

export interface ColorPaletteGeneratorProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  defaultColor?: string;
  defaultHarmony?: Harmony;
  defaultFormat?: ColorFormat;
  /** Show the harmony and format menus. */
  showControls?: boolean;
  /** Show the export box (CSS, Tailwind or JSON). */
  showExport?: boolean;
  /** Called when the base colour changes. */
  onColorChange?: (hex: string) => void;
}

/** A base colour picker, a harmony menu, the palette, and code to export. */
export function ColorPaletteGenerator({ defaultColor = "#8B5CF6", defaultHarmony = "shades", defaultFormat = "hex", showControls = true, showExport = true, onColorChange, className, ...props }: ColorPaletteGeneratorProps) {
  const id = React.useId();
  const [color, setColor] = React.useState(parseHex(defaultColor) ?? "#8B5CF6");
  const [draft, setDraft] = React.useState(color);
  const [harmony, setHarmony] = React.useState<Harmony>(defaultHarmony);
  const [format, setFormat] = React.useState<ColorFormat>(defaultFormat);
  const [exportAs, setExportAs] = React.useState<ExportFormat>("css");
  const [exportCopied, flashExport] = useFlash<boolean>();
  const [status, setStatus] = React.useState("");

  const groups = React.useMemo(() => generatePalette(color, harmony), [color, harmony]);
  const all = groups.flatMap((g) => g.swatches);
  const passing = all.filter((s) => s.contrast >= 4.5).length;
  const invalid = draft.trim() !== "" && !parseHex(draft);
  const code = React.useMemo(() => exportPalette(groups, exportAs), [groups, exportAs]);

  const update = (hex: string) => {
    setColor(hex);
    setDraft(hex);
    onColorChange?.(hex);
  };
  const random = () => update(hslToHex([Math.random() * 360, 55 + Math.random() * 35, 40 + Math.random() * 20]));

  return (
    <section data-slot="color-palette-generator" className={cn("@container/palette w-full text-foreground", className)} {...props}>
      <div className="mx-auto w-full max-w-6xl space-y-6 p-4 @2xl/palette:p-6">
        <div className={cn("grid gap-4 rounded-xl border bg-card p-4 @2xl/palette:p-5", showControls && "@3xl/palette:grid-cols-3")}>
          <div className="space-y-1.5">
            <label htmlFor={`${id}-hex`} className="text-sm font-medium">Base color</label>
            <div className="flex items-center gap-2">
              <input type="color" aria-label="Pick a base color" value={color.toLowerCase()} onChange={(e) => update(e.target.value.toUpperCase())} className="size-10 shrink-0 cursor-pointer rounded-lg border bg-transparent p-1 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-0" />
              <input
                id={`${id}-hex`}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  const ok = parseHex(e.target.value);
                  if (ok) {
                    setColor(ok);
                    onColorChange?.(ok);
                  }
                }}
                onBlur={() => setDraft(color)}
                spellCheck={false}
                autoComplete="off"
                aria-invalid={invalid}
                aria-describedby={invalid ? `${id}-err` : undefined}
                className={cn(field, "font-mono uppercase")}
              />
              <button type="button" onClick={random} aria-label="Random color" className={cn(btn, "w-10 shrink-0 px-0")}>
                <ShuffleIcon />
              </button>
            </div>
            {invalid && <p id={`${id}-err`} className="text-xs text-destructive">Use a hex color such as #8B5CF6.</p>}
          </div>

          {showControls && (
            <>
              <div className="space-y-1.5">
                <label htmlFor={`${id}-harmony`} className="text-sm font-medium">Color harmony</label>
                <select id={`${id}-harmony`} value={harmony} onChange={(e) => setHarmony(e.target.value as Harmony)} className={field}>
                  {(Object.keys(harmonyLabels) as Harmony[]).map((h) => (<option key={h} value={h}>{harmonyLabels[h]}</option>))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor={`${id}-format`} className="text-sm font-medium">Value format</label>
                <select id={`${id}-format`} value={format} onChange={(e) => setFormat(e.target.value as ColorFormat)} className={field}>
                  <option value="hex">HEX</option>
                  <option value="rgb">RGB</option>
                  <option value="hsl">HSL</option>
                </select>
              </div>
            </>
          )}
        </div>

        <ColorPalette groups={groups} format={format} onCopy={(v) => setStatus(`${v} copied`)} />

        <p role="status" className="text-sm text-muted-foreground">
          {status || `${passing} of ${all.length} swatches reach contrast 4.5 (AA) with their text color. Press a swatch to copy it.`}
        </p>

        {showExport && (
          <div className="space-y-3 rounded-xl border bg-card p-4 @2xl/palette:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div role="group" aria-label="Export format" className="flex gap-2">
                {([["css", "CSS variables"], ["tailwind", "Tailwind"], ["json", "JSON"]] as const).map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={exportAs === k} onClick={() => setExportAs(k)} className={cn("h-8 cursor-pointer rounded-full border px-3 text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", exportAs === k ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>{label}</button>
                ))}
              </div>
              <button
                type="button"
                className={cn(btn, "h-8")}
                onClick={async () => {
                  if (await copyText(code)) flashExport(true);
                }}
              >
                {exportCopied ? <CheckIcon /> : <CopyIcon />}
                {exportCopied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre tabIndex={0} className="max-h-64 overflow-auto rounded-lg bg-muted/50 p-4 font-mono text-xs leading-relaxed outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"><code>{code}</code></pre>
          </div>
        )}
      </div>
    </section>
  );
}

export default ColorPaletteGenerator;
