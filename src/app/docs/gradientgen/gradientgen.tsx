"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------- Types ---------------------------------- */

export type GradientType = "linear" | "radial" | "conic";
export type GradientOutput = "css" | "tailwind" | "animated" | "json";

export interface GradientStop {
  id: string;
  /** A hex colour such as `#4f46e5`. */
  color: string;
  /** Where the colour sits, from 0 to 100. */
  position: number;
}

export interface GradientValue {
  type: GradientType;
  /** Direction of a linear gradient, or the start of a conic one, in degrees. */
  angle: number;
  /** Centre of a radial or conic gradient, in percent. */
  x: number;
  y: number;
  stops: GradientStop[];
}

export interface GradientPreset {
  name: string;
  colors: string[];
}

/* ------------------------------ Gradient maths ----------------------------- */

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const isHex = (v: string) => HEX.test(v.trim());
const normalizeHex = (v: string) => {
  const s = v.trim().toLowerCase();
  return s.length === 4 ? `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}` : s;
};

let counter = 0;
const nextId = () => `stop-${++counter}`;

/** Makes stops from colours, spread evenly from 0 to 100. */
export function stopsFromColors(colors: string[]): GradientStop[] {
  return colors.map((color, i) => ({ id: nextId(), color: normalizeHex(color), position: colors.length === 1 ? 0 : Math.round((i / (colors.length - 1)) * 100) }));
}

export const defaultGradient = (): GradientValue => ({ type: "linear", angle: 135, x: 50, y: 50, stops: stopsFromColors(["#4f46e5", "#06b6d4"]) });

const stopList = (stops: GradientStop[]) =>
  [...stops]
    .sort((a, b) => a.position - b.position)
    .map((s) => `${s.color} ${s.position}%`)
    .join(", ");

/** The CSS value for a gradient, for example `linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)`. */
export function buildGradient(v: GradientValue): string {
  const list = stopList(v.stops);
  if (v.type === "linear") return `linear-gradient(${v.angle}deg, ${list})`;
  if (v.type === "radial") return `radial-gradient(circle at ${v.x}% ${v.y}%, ${list})`;
  return `conic-gradient(from ${v.angle}deg at ${v.x}% ${v.y}%, ${list})`;
}

/** The text to copy for each output format. */
export function exportGradient(v: GradientValue, format: GradientOutput, seconds = 6): string {
  const css = buildGradient(v);
  if (format === "css") return `background: ${css};`;
  if (format === "tailwind") return `bg-[${css.replace(/, /g, ",").replace(/ /g, "_")}]`;
  if (format === "json") return JSON.stringify({ type: v.type, angle: v.angle, x: v.x, y: v.y, stops: v.stops.map(({ color, position }) => ({ color, position })) }, null, 2);

  const list = stopList(v.stops);
  const reduced = `\n\n@media (prefers-reduced-motion: reduce) {\n  .animated-gradient {\n    animation: none;\n  }\n}`;
  if (v.type === "radial") {
    return `.animated-gradient {\n  background: radial-gradient(circle at center, ${list});\n  background-size: 200% 200%;\n  animation: gradient-pan ${seconds}s ease-in-out infinite alternate;\n}\n\n@keyframes gradient-pan {\n  from { background-position: 0% 50%; }\n  to { background-position: 100% 50%; }\n}${reduced}`;
  }
  const head = v.type === "linear" ? `linear-gradient(var(--gradient-angle), ${list})` : `conic-gradient(from var(--gradient-angle) at ${v.x}% ${v.y}%, ${list})`;
  return `@property --gradient-angle {\n  syntax: "<angle>";\n  initial-value: ${v.angle}deg;\n  inherits: false;\n}\n\n.animated-gradient {\n  background: ${head};\n  animation: gradient-spin ${seconds}s linear infinite;\n}\n\n@keyframes gradient-spin {\n  to { --gradient-angle: ${v.angle + 360}deg; }\n}${reduced}`;
}

export const gradientPresets: GradientPreset[] = [
  { name: "Sunset", colors: ["#ff7e5f", "#feb47b"] },
  { name: "Ocean", colors: ["#667eea", "#764ba2"] },
  { name: "Forest", colors: ["#134e5e", "#71b280"] },
  { name: "Purple Rain", colors: ["#667eea", "#764ba2", "#f093fb"] },
  { name: "Fire", colors: ["#f12711", "#f5af19"] },
  { name: "Ice", colors: ["#a8edea", "#fed6e3"] },
  { name: "Neon", colors: ["#ff006e", "#8338ec", "#3a86ff"] },
  { name: "Peach", colors: ["#ffecd2", "#fcb69f"] },
  { name: "Sky", colors: ["#56ccf2", "#2f80ed"] },
  { name: "Aqua Marine", colors: ["#1a2980", "#26d0ce"] },
  { name: "Mint", colors: ["#00b09b", "#96c93d"] },
  { name: "Midnight", colors: ["#232526", "#414345"] },
  { name: "Sunrise", colors: ["#ff512f", "#dd2476"] },
  { name: "Tropical", colors: ["#fa709a", "#fee140"] },
  { name: "Deep Sea", colors: ["#2c3e50", "#3498db"] },
  { name: "Cotton Candy", colors: ["#fbc2eb", "#a6c1ee"] },
  { name: "Lavender", colors: ["#c471f5", "#fa71cd"] },
  { name: "Golden Hour", colors: ["#fdc830", "#f37335"] },
  { name: "Indigo", colors: ["#4e54c8", "#8f94fb"] },
  { name: "Spring", colors: ["#00f260", "#0575e6"] },
  { name: "Electric", colors: ["#fc466b", "#3f5efb"] },
  { name: "Teal", colors: ["#11998e", "#38ef7d"] },
  { name: "Berry", colors: ["#8e2de2", "#4a00e0"] },
  { name: "Turquoise", colors: ["#00c6ff", "#0072ff"] },
];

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

const randomHex = () => `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;

const field =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20";
const btn =
  "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md border bg-background px-3 text-sm font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-4";
const pill = (on: boolean) =>
  cn("h-8 cursor-pointer rounded-full border px-3 text-sm capitalize outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", on ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground");
const range = "w-full cursor-pointer accent-primary";

const ic = { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const PlusIcon = () => (<svg {...ic}><path d="M12 5v14M5 12h14" /></svg>);
const TrashIcon = () => (<svg {...ic}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg>);
const CopyIcon = () => (<svg {...ic}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>);
const CheckIcon = () => (<svg {...ic}><path d="m5 12 5 5 9-10" /></svg>);
const ShuffleIcon = () => (<svg {...ic}><path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2a4 4 0 0 0 3.3-1.7l5.4-8.6A4 4 0 0 1 16 6h6M2 6h2a4 4 0 0 1 3.6 2.2M22 18h-6a4 4 0 0 1-3.3-1.8" /></svg>);
const SwapIcon = () => (<svg {...ic}><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" /></svg>);

/* ------------------------------ GradientPreview ---------------------------- */

/** A box painted with a gradient. Pass your own `children` to see content on top of it. */
export function GradientPreview({ value, className, children, ...props }: { value: GradientValue } & React.HTMLAttributes<HTMLDivElement>) {
  const css = buildGradient(value);
  return (
    <div data-slot="gradient-preview" role="img" aria-label={`Gradient preview: ${css}`} className={cn("relative overflow-hidden rounded-xl border", className)} style={{ background: css }} {...props}>
      {children}
    </div>
  );
}

/* -------------------------------- Stop editor ------------------------------ */

function StopRow({ stop, index, canRemove, onChange, onRemove }: { stop: GradientStop; index: number; canRemove: boolean; onChange: (p: Partial<GradientStop>) => void; onRemove: () => void }) {
  const [draft, setDraft] = React.useState(stop.color);
  React.useEffect(() => setDraft(stop.color), [stop.color]);
  const invalid = !isHex(draft);
  return (
    <li className="flex flex-wrap items-center gap-2 rounded-lg border p-2">
      <input type="color" aria-label={`Color ${index + 1}`} value={stop.color} onChange={(e) => onChange({ color: e.target.value })} className="size-9 shrink-0 cursor-pointer rounded-lg border bg-transparent p-1 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-md [&::-moz-color-swatch]:border-0" />
      <input
        aria-label={`Color ${index + 1} hex value`}
        aria-invalid={invalid}
        value={draft}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => {
          setDraft(e.target.value);
          if (isHex(e.target.value)) onChange({ color: normalizeHex(e.target.value) });
        }}
        onBlur={() => setDraft(stop.color)}
        className={cn(field, "w-24 font-mono uppercase")}
      />
      <input type="range" min={0} max={100} aria-label={`Color ${index + 1} position`} value={stop.position} onChange={(e) => onChange({ position: Number(e.target.value) })} className={cn(range, "min-w-24 flex-1")} />
      <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">{stop.position}%</span>
      <button type="button" onClick={onRemove} disabled={!canRemove} aria-label={`Remove color ${index + 1}`} className={cn(btn, "size-9 px-0")}>
        <TrashIcon />
      </button>
    </li>
  );
}

/* ---------------------------- GradientGenerator ---------------------------- */

export interface GradientGeneratorProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  defaultValue?: GradientValue;
  /** The presets in the preset list. */
  presets?: GradientPreset[];
  /** Show the preset list. */
  showPresets?: boolean;
  /** Show the code box. */
  showOutput?: boolean;
  /** Called every time the gradient changes. */
  onChange?: (value: GradientValue, css: string) => void;
}

const directions: [number, string, string][] = [[0, "↑", "top"], [45, "↗", "top right"], [90, "→", "right"], [135, "↘", "bottom right"], [180, "↓", "bottom"], [225, "↙", "bottom left"], [270, "←", "left"], [315, "↖", "top left"]];

/**
 * Build a linear, radial or conic gradient: edit the colour stops, direction and centre, start from a preset,
 * and copy the result as CSS, Tailwind, animated CSS or JSON.
 */
export function GradientGenerator({ defaultValue, presets = gradientPresets, showPresets = true, showOutput = true, onChange, className, ...props }: GradientGeneratorProps) {
  const id = React.useId();
  const [value, setValue] = React.useState<GradientValue>(() => defaultValue ?? defaultGradient());
  const [output, setOutput] = React.useState<GradientOutput>("css");
  const [seconds, setSeconds] = React.useState(6);
  const [copied, setCopied] = React.useState(false);
  const lastValue = React.useRef(value);
  const onChangeRef = React.useRef(onChange);
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => {
    onChangeRef.current = onChange;
  });

  // Compare against the last seen value so a StrictMode effect re-run does not fire onChange on mount.
  React.useEffect(() => {
    if (lastValue.current === value) return;
    lastValue.current = value;
    onChangeRef.current?.(value, buildGradient(value));
  }, [value]);

  React.useEffect(() => () => clearTimeout(copyTimer.current), []);

  const patch = (p: Partial<GradientValue>) => setValue((v) => ({ ...v, ...p }));
  const setStop = (sid: string, p: Partial<GradientStop>) => patch({ stops: value.stops.map((s) => (s.id === sid ? { ...s, ...p } : s)) });
  const code = exportGradient(value, output, seconds);
  const hasAngle = value.type !== "radial";
  const hasCenter = value.type !== "linear";

  const reverse = () => patch({ stops: value.stops.map((s) => ({ ...s, position: 100 - s.position })) });
  const randomize = () => patch({ stops: stopsFromColors(Array.from({ length: 2 + Math.floor(Math.random() * 3) }, randomHex)), angle: Math.floor(Math.random() * 12) * 30 });

  return (
    <section data-slot="gradient-generator" className={cn("@container/gradient w-full text-foreground", className)} {...props}>
      <div className="mx-auto grid w-full max-w-6xl gap-6 p-4 @2xl/gradient:p-6 @4xl/gradient:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-4 @4xl/gradient:sticky @4xl/gradient:top-4 @4xl/gradient:self-start">
          <GradientPreview value={value} className="aspect-[16/10] w-full" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={randomize} className={btn}><ShuffleIcon />Random</button>
            <button type="button" onClick={reverse} className={btn}><SwapIcon />Reverse</button>
            <button type="button" onClick={() => setValue(defaultGradient())} className={btn}>Reset</button>
          </div>
          {showPresets && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Presets</p>
              <ul role="list" className="m-0 grid list-none grid-cols-4 gap-2 p-0 @xl/gradient:grid-cols-6">
                {presets.map((p) => (
                  <li key={p.name}>
                    <button
                      type="button"
                      title={p.name}
                      aria-label={`Use preset ${p.name}`}
                      onClick={() => patch({ stops: stopsFromColors(p.colors) })}
                      className="block h-10 w-full cursor-pointer rounded-md border outline-none transition-transform duration-150 ease-out hover:scale-105 active:scale-100 focus-visible:ring-[3px] focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:scale-100"
                      style={{ background: `linear-gradient(135deg, ${p.colors.join(", ")})` }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div role="group" aria-label="Gradient type" className="flex gap-2">
            {(["linear", "radial", "conic"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={value.type === t} onClick={() => patch({ type: t })} className={pill(value.type === t)}>{t}</button>
            ))}
          </div>

          {hasAngle && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor={`${id}-angle`} className="font-medium">{value.type === "linear" ? "Angle" : "Start angle"}</label>
                <span className="tabular-nums text-muted-foreground">{value.angle}°</span>
              </div>
              <input id={`${id}-angle`} type="range" min={0} max={360} value={value.angle} onChange={(e) => patch({ angle: Number(e.target.value) })} className={range} />
              {value.type === "linear" && (
                <div role="group" aria-label="Direction" className="flex flex-wrap gap-1.5">
                  {directions.map(([a, arrow, name]) => (
                    <button key={a} type="button" aria-label={`To ${name}`} aria-pressed={value.angle === a} onClick={() => patch({ angle: a })} className={cn("size-8 cursor-pointer rounded-md border text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50", value.angle === a ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}>{arrow}</button>
                  ))}
                </div>
              )}
            </div>
          )}

          {hasCenter && (
            <div className="grid gap-4 @xl/gradient:grid-cols-2">
              {(["x", "y"] as const).map((k) => (
                <div key={k} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor={`${id}-${k}`} className="font-medium">Center {k.toUpperCase()}</label>
                    <span className="tabular-nums text-muted-foreground">{value[k]}%</span>
                  </div>
                  <input id={`${id}-${k}`} type="range" min={0} max={100} value={value[k]} onChange={(e) => patch({ [k]: Number(e.target.value) })} className={range} />
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Colors</p>
              <button type="button" onClick={() => patch({ stops: [...value.stops, { id: nextId(), color: randomHex(), position: 100 }] })} disabled={value.stops.length >= 8} className={cn(btn, "h-8")}><PlusIcon />Add color</button>
            </div>
            <ul role="list" className="m-0 list-none space-y-2 p-0">
              {value.stops.map((s, i) => (
                <StopRow key={s.id} stop={s} index={i} canRemove={value.stops.length > 2} onChange={(p) => setStop(s.id, p)} onRemove={() => patch({ stops: value.stops.filter((x) => x.id !== s.id) })} />
              ))}
            </ul>
          </div>

          {showOutput && (
            <div className="space-y-3 rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div role="group" aria-label="Output format" className="flex flex-wrap gap-2">
                  {([["css", "CSS"], ["tailwind", "Tailwind"], ["animated", "Animated CSS"], ["json", "JSON"]] as const).map(([k, label]) => (
                    <button key={k} type="button" aria-pressed={output === k} onClick={() => setOutput(k)} className={cn(pill(output === k), "normal-case")}>{label}</button>
                  ))}
                </div>
                <button
                  type="button"
                  className={cn(btn, "h-8 min-w-24")}
                  onClick={async () => {
                    if (await copyText(code)) {
                      setCopied(true);
                      clearTimeout(copyTimer.current);
                      copyTimer.current = setTimeout(() => setCopied(false), 1500);
                    }
                  }}
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {output === "animated" && (
                <div className="flex items-center gap-3 text-sm">
                  <label htmlFor={`${id}-sec`} className="font-medium">Seconds per turn</label>
                  <input id={`${id}-sec`} type="number" min={1} max={60} value={seconds} onChange={(e) => setSeconds(Math.min(60, Math.max(1, Number(e.target.value) || 1)))} className={cn(field, "w-20")} />
                </div>
              )}
              <pre tabIndex={0} className="max-h-72 overflow-auto rounded-lg bg-muted/50 p-4 font-mono text-xs leading-relaxed outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"><code>{code}</code></pre>
              <p role="status" className="sr-only">{copied ? "Copied" : ""}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default GradientGenerator;
