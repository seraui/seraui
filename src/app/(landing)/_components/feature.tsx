"use client";

import * as React from "react";
import {
  BentoCard,
  BentoCardProps,
  BentoGrid,
} from "@/app/docs/bento-grid/bento-grid";
import { SiNextdotjs, SiReact, SiRemix, SiVite } from "react-icons/si";

const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]";

const METRIC_SERIES = {
  "7d": {
    total: "2,418",
    delta: "+14.2%",
    bars: [0.42, 0.64, 0.52, 0.78, 0.68, 0.9, 0.84],
  },
  "30d": {
    total: "9,840",
    delta: "+28.6%",
    bars: [0.35, 0.48, 0.62, 0.58, 0.82, 0.74, 0.96],
  },
} as const;

function ComponentsPreview() {
  const [tab, setTab] = React.useState<"form" | "dashboard">("form");
  const [autoDeploy, setAutoDeploy] = React.useState(true);
  const [deployState, setDeployState] = React.useState<
    "idle" | "deploying" | "deployed"
  >("idle");
  const [range, setRange] = React.useState<"7d" | "30d">("7d");
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  const handleDeploy = () => {
    clearTimers();
    if (deployState === "deployed") {
      setDeployState("idle");
      return;
    }
    setDeployState("deploying");
    const t1 = window.setTimeout(() => {
      setDeployState("deployed");
      const t2 = window.setTimeout(() => {
        setDeployState("idle");
      }, 1800);
      timersRef.current.push(t2);
    }, 550);
    timersRef.current.push(t1);
  };

  const series = METRIC_SERIES[range];

  return (
    <div className="flex h-full items-center justify-center px-6 pt-6">
      <div
        className={`relative z-20 w-full rounded-xl border border-border/80 bg-background/90 p-3 shadow-xs backdrop-blur-xs transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:-translate-y-0.5`}
      >
        {/* Top segmented switcher */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Component demo mode"
            className="relative grid grid-cols-2 rounded-lg border bg-muted/70 p-0.5 text-[11px] font-medium"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-md bg-background shadow-2xs ring-1 ring-black/5 transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none dark:ring-white/10 ${
                tab === "dashboard" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              type="button"
              role="tab"
              aria-selected={tab === "form"}
              onClick={() => setTab("form")}
              className={`relative z-10 rounded-md px-2.5 py-1 transition-[transform,color] duration-150 ${EASE_OUT} active:scale-[0.97] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 ${
                tab === "form"
                  ? "text-(--title,var(--card-foreground))"
                  : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-(--title,var(--card-foreground))"
              }`}
            >
              Form
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "dashboard"}
              onClick={() => setTab("dashboard")}
              className={`relative z-10 rounded-md px-2.5 py-1 transition-[transform,color] duration-150 ${EASE_OUT} active:scale-[0.97] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 ${
                tab === "dashboard"
                  ? "text-(--title,var(--card-foreground))"
                  : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-(--title,var(--card-foreground))"
              }`}
            >
              Dashboard
            </button>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/25 bg-brand-500/10 px-2 py-0.5 font-mono text-[10px] text-brand-500 dark:text-brand-400">
            <span
              className={`size-1.5 rounded-full transition-colors duration-200 ${
                deployState === "deployed"
                  ? "bg-emerald-500"
                  : deployState === "deploying"
                    ? "bg-brand-500"
                    : "bg-brand-500/80"
              }`}
            />
            {tab === "form" ? "Interactive" : "Live"}
          </span>
        </div>

        {/* Fixed-height stage to prevent layout shift when switching views */}
        <div className="relative h-[82px]">
          {/* Form view */}
          <div
            aria-hidden={tab !== "form"}
            className={`absolute inset-0 flex flex-col justify-between transition-[opacity,transform,filter] duration-200 ${EASE_OUT} motion-reduce:transition-none ${
              tab === "form"
                ? "pointer-events-auto scale-100 opacity-100 blur-0"
                : "pointer-events-none scale-[0.97] opacity-0 blur-[2px]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 rounded-lg border bg-card/80 px-2.5 py-1.5">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-(--title,var(--card-foreground))">
                  Auto-deploy previews
                </p>
                <p className="truncate font-mono text-[10px] text-muted-foreground">
                  {autoDeploy ? "on push to main" : "manual trigger"}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoDeploy}
                aria-label="Toggle auto-deploy previews"
                tabIndex={tab === "form" ? 0 : -1}
                onClick={() => setAutoDeploy((prev) => !prev)}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${EASE_OUT} active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 motion-reduce:transition-none ${
                  autoDeploy ? "bg-brand-500" : "bg-muted-foreground/30"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-4 rounded-full bg-white shadow-xs transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none ${
                    autoDeploy ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                tabIndex={tab === "form" ? 0 : -1}
                onClick={handleDeploy}
                className={`relative inline-flex h-7 flex-1 items-center justify-center overflow-hidden rounded-md px-3 text-xs font-medium text-white transition-[transform,background-color,filter] duration-150 ${EASE_OUT} active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 motion-reduce:transition-none ${
                  deployState === "deployed"
                    ? "bg-emerald-600 shadow-xs"
                    : "bg-linear-to-b from-brand-400 to-brand-500 shadow-[0_1px_2px_0_rgb(0_0_0/0.05),inset_0_1px_0_0_rgb(255_255_255/0.2)] [@media(hover:hover)_and_(pointer:fine)]:hover:brightness-105"
                }`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-200 ${EASE_OUT} motion-reduce:transition-none ${
                    deployState === "idle"
                      ? "scale-100 opacity-100 blur-0"
                      : "pointer-events-none absolute scale-95 opacity-0 blur-[2px]"
                  }`}
                >
                  Deploy
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 transition-[opacity,transform,filter] duration-200 ${EASE_OUT} motion-reduce:transition-none ${
                    deployState === "deploying"
                      ? "scale-100 opacity-100 blur-0"
                      : "pointer-events-none absolute scale-95 opacity-0 blur-[2px]"
                  }`}
                >
                  <span className="size-3 animate-spin rounded-full border-[1.5px] border-white/35 border-t-white" />
                  Deploying
                </span>
                <span
                  className={`inline-flex items-center gap-1 transition-[opacity,transform,filter] duration-200 ${EASE_OUT} motion-reduce:transition-none ${
                    deployState === "deployed"
                      ? "scale-100 opacity-100 blur-0"
                      : "pointer-events-none absolute scale-95 opacity-0 blur-[2px]"
                  }`}
                >
                  <svg
                    width={12}
                    height={12}
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 6.25L4.75 8.5L9.5 3.75"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={deployState === "deployed" ? 0 : 1}
                      className={`transition-[stroke-dashoffset] duration-200 ${EASE_OUT} motion-reduce:transition-none motion-reduce:[stroke-dashoffset:0]`}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Deployed
                </span>
              </button>

              <button
                type="button"
                tabIndex={tab === "form" ? 0 : -1}
                onClick={() => setTab("dashboard")}
                className={`inline-flex h-7 items-center rounded-md border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-[transform,color,border-color] duration-150 ${EASE_OUT} active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/20 [@media(hover:hover)_and_(pointer:fine)]:hover:text-(--title,var(--card-foreground))`}
              >
                Metrics
              </button>
            </div>
          </div>

          {/* Dashboard view */}
          <div
            aria-hidden={tab !== "dashboard"}
            className={`absolute inset-0 flex flex-col justify-between transition-[opacity,transform,filter] duration-200 ${EASE_OUT} motion-reduce:transition-none ${
              tab === "dashboard"
                ? "pointer-events-auto scale-100 opacity-100 blur-0"
                : "pointer-events-none scale-[0.97] opacity-0 blur-[2px]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-semibold tracking-tight tabular-nums text-(--title,var(--card-foreground))">
                  {series.total}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-emerald-700 dark:text-emerald-300">
                  {series.delta}
                </span>
              </div>

              <div className="inline-flex rounded-md border bg-muted/60 p-0.5 font-mono text-[10px]">
                {(["7d", "30d"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    tabIndex={tab === "dashboard" ? 0 : -1}
                    onClick={() => setRange(r)}
                    className={`rounded px-1.5 py-0.5 transition-[transform,background-color,color] duration-150 ${EASE_OUT} active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 ${
                      range === r
                        ? "bg-background text-(--title,var(--card-foreground)) shadow-2xs"
                        : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-(--title,var(--card-foreground))"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid h-11 grid-cols-7 items-end gap-1.5 rounded-lg border bg-card/80 px-2.5 py-2">
              {series.bars.map((value, index) => (
                <div
                  key={index}
                  className="h-full w-full overflow-hidden rounded-xs bg-brand-500/12"
                >
                  <div
                    className={`h-full w-full origin-bottom rounded-xs bg-linear-to-t from-brand-500 to-brand-400 transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none`}
                    style={{
                      transform: `scaleY(${value})`,
                      transitionDelay: `${index * 20}ms`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TAILWIND_THEMES = [
  {
    id: "blue",
    label: "brand-500",
    swatch: "bg-brand-500",
    button: "bg-brand-500 text-white",
    badge: "border-brand-500/25 bg-brand-500/10 text-brand-600 dark:text-brand-300",
    radius: "rounded-lg",
  },
  {
    id: "violet",
    label: "violet-500",
    swatch: "bg-violet-500",
    button: "bg-violet-600 text-white",
    badge: "border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    radius: "rounded-full",
  },
  {
    id: "emerald",
    label: "emerald-500",
    swatch: "bg-emerald-500",
    button: "bg-emerald-600 text-white",
    badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    radius: "rounded-md",
  },
  {
    id: "zinc",
    label: "zinc-900",
    swatch: "bg-zinc-900 dark:bg-zinc-200",
    button: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900",
    badge: "border-zinc-500/25 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
    radius: "rounded-lg",
  },
] as const;

function TailwindPreview() {
  const [selected, setSelected] = React.useState(0);
  const theme = TAILWIND_THEMES[selected];

  return (
    <div className="flex h-full items-center px-6 pt-6">
      <div
        className={`relative z-20 w-full rounded-xl border border-border/80 bg-background/90 p-3 shadow-xs backdrop-blur-xs transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:-translate-y-0.5`}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Theme accent">
            {TAILWIND_THEMES.map((item, index) => {
              const isActive = index === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  aria-label={`Select ${item.label} theme`}
                  onClick={() => setSelected(index)}
                  className={`flex size-6 items-center justify-center rounded-full border transition-[transform,border-color] duration-150 ${EASE_OUT} active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 ${
                    isActive
                      ? "border-foreground/35 bg-muted/70"
                      : "border-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:border-border"
                  }`}
                >
                  <span
                    className={`size-3 rounded-full ring-1 ring-black/10 dark:ring-white/15 ${item.swatch}`}
                  />
                </button>
              );
            })}
          </div>

          <span className="rounded-md border bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            {theme.label}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border bg-card/80 px-2.5 py-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-medium transition-colors duration-200 ${EASE_OUT} ${theme.radius} ${theme.badge}`}
            >
              {theme.radius}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              bg-card
            </span>
          </div>
          <span
            className={`inline-flex h-6 items-center px-2.5 text-[11px] font-medium shadow-2xs transition-[background-color,color,border-radius] duration-200 ${EASE_OUT} ${theme.radius} ${theme.button}`}
          >
            Publish
          </span>
        </div>
      </div>
    </div>
  );
}

function CatalogPreview() {
  const rows = [
    [
      { name: "Bento Grid", tag: "Layout" },
      { name: "Drawer", tag: "Overlay" },
      { name: "Tabs", tag: "Nav" },
      { name: "Dropdown", tag: "Menu" },
      { name: "Accordion", tag: "Display" },
    ],
    [
      { name: "Copy Button", tag: "Action" },
      { name: "Carousel", tag: "Media" },
      { name: "Combo Box", tag: "Input" },
      { name: "File Tree", tag: "Data" },
      { name: "Tooltip", tag: "Hint" },
    ],
    [
      { name: "Command", tag: "Search" },
      { name: "Toast", tag: "Feedback" },
      { name: "Dialog", tag: "Modal" },
      { name: "Data Table", tag: "Grid" },
      { name: "Popover", tag: "Float" },
    ],
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full items-center overflow-hidden px-6 pt-6"
    >
      <div className="flex w-full flex-col gap-2 [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`grid grid-cols-3 gap-2 sm:grid-cols-5 transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none ${
              rowIndex === 1
                ? "[@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:translate-x-1"
                : "[@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:-translate-x-0.5"
            }`}
          >
            {row.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-1.5 truncate rounded-lg border border-border/80 bg-background/90 px-2.5 py-2 text-xs font-medium text-(--title,var(--card-foreground)) shadow-2xs backdrop-blur-xs"
              >
                <span className="truncate">{item.name}</span>
                <span className="hidden font-mono text-[9px] text-muted-foreground/80 xl:inline">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function FrameworksPreview() {
  const frameworks = [
    {
      name: "Next.js",
      file: "app/page.tsx",
      Icon: SiNextdotjs,
      iconClass: "text-zinc-900 dark:text-zinc-100",
      badgeClass: "bg-zinc-500/10 border-zinc-500/20",
      delay: "delay-0",
    },
    {
      name: "React",
      file: "src/App.tsx",
      Icon: SiReact,
      iconClass: "text-sky-500",
      badgeClass: "bg-sky-500/10 border-sky-500/20",
      delay: "delay-[35ms]",
    },
    {
      name: "Vite",
      file: "vite.config.ts",
      Icon: SiVite,
      iconClass: "text-violet-500",
      badgeClass: "bg-violet-500/10 border-violet-500/20",
      delay: "delay-[65ms]",
    },
    {
      name: "Remix",
      file: "routes/_index.tsx",
      Icon: SiRemix,
      iconClass: "text-rose-500 dark:text-rose-400",
      badgeClass: "bg-rose-500/10 border-rose-500/20",
      delay: "delay-[90ms]",
    },
  ];

  return (
    <div aria-hidden="true" className="flex h-full items-center px-6 pt-6">
      <div className="grid w-full grid-cols-2 gap-2">
        {frameworks.map(({ name, file, Icon, iconClass, badgeClass, delay }) => (
          <div
            key={name}
            className={`flex items-center gap-2.5 rounded-xl border border-border/80 bg-background/90 px-3 py-2.5 shadow-2xs backdrop-blur-xs transition-transform duration-200 ${EASE_OUT} ${delay} motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:-translate-y-0.5`}
          >
            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-lg border ${badgeClass}`}
            >
              <Icon className={`size-3.5 ${iconClass}`} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-(--title,var(--card-foreground))">
                {name}
              </p>
              <p className="truncate font-mono text-[10px] text-muted-foreground">
                {file}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CURVE_PRESETS = [
  {
    id: "ease-out",
    label: "Ease Out",
    css: "cubic-bezier(0.23, 1, 0.32, 1)",
    points: [0.23, 1, 0.32, 1] as const,
  },
  {
    id: "in-out",
    label: "In-Out",
    css: "cubic-bezier(0.77, 0, 0.175, 1)",
    points: [0.77, 0, 0.175, 1] as const,
  },
  {
    id: "spring",
    label: "Spring",
    css: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    points: [0.34, 1.56, 0.64, 1] as const,
  },
  {
    id: "linear",
    label: "Linear",
    css: "linear",
    points: [0, 0, 1, 1] as const,
  },
] as const;

type CurvePresetId = (typeof CURVE_PRESETS)[number]["id"];

const DEMO_DURATION_MS = 650;
const SVG_X0 = 8;
const SVG_X1 = 152;
const SVG_Y0 = 44;
const SVG_Y1 = 14;

function MotionPreview() {
  const [presetId, setPresetId] = React.useState<CurvePresetId>("ease-out");
  const pillRef = React.useRef<HTMLDivElement | null>(null);
  const playheadRef = React.useRef<SVGGElement | null>(null);
  const animationsRef = React.useRef<Animation[]>([]);

  const activePreset =
    CURVE_PRESETS.find((preset) => preset.id === presetId) ?? CURVE_PRESETS[0];

  const cancelAnimations = React.useCallback(() => {
    animationsRef.current.forEach((anim) => anim.cancel());
    animationsRef.current = [];
  }, []);

  const playCurve = React.useCallback(
    (easing: string) => {
      cancelAnimations();

      const pill = pillRef.current;
      const playhead = playheadRef.current;
      if (!pill && !playhead) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        if (pill) {
          pill.style.transform = "translateX(300%)";
          animationsRef.current.push(
            pill.animate([{ opacity: 0.55 }, { opacity: 1 }], {
              duration: 150,
              easing: "ease",
            })
          );
        }
        if (playhead) {
          playhead.style.transform = `translateX(${SVG_X1 - SVG_X0}px)`;
          animationsRef.current.push(
            playhead.animate([{ opacity: 0.55 }, { opacity: 1 }], {
              duration: 150,
              easing: "ease",
            })
          );
        }
        return;
      }

      if (pill) {
        pill.style.transform = "";
        animationsRef.current.push(
          pill.animate(
            [{ transform: "translateX(0%)" }, { transform: "translateX(300%)" }],
            {
              duration: DEMO_DURATION_MS,
              easing,
              fill: "forwards",
            }
          )
        );
      }

      if (playhead) {
        playhead.style.transform = "";
        animationsRef.current.push(
          playhead.animate(
            [
              { transform: "translateX(0px)" },
              { transform: `translateX(${SVG_X1 - SVG_X0}px)` },
            ],
            {
              duration: DEMO_DURATION_MS,
              easing,
              fill: "forwards",
            }
          )
        );
      }
    },
    [cancelAnimations]
  );

  React.useEffect(() => {
    playCurve(activePreset.css);
    return cancelAnimations;
  }, [activePreset.css, cancelAnimations, playCurve]);

  const [x1, y1, x2, y2] = activePreset.points;
  const cx1 = SVG_X0 + x1 * (SVG_X1 - SVG_X0);
  const cy1 = SVG_Y0 - y1 * (SVG_Y0 - SVG_Y1);
  const cx2 = SVG_X0 + x2 * (SVG_X1 - SVG_X0);
  const cy2 = SVG_Y0 - y2 * (SVG_Y0 - SVG_Y1);
  const curvePath = `M${SVG_X0} ${SVG_Y0} C${cx1} ${cy1}, ${cx2} ${cy2}, ${SVG_X1} ${SVG_Y1}`;
  const areaPath = `${curvePath} L${SVG_X1} ${SVG_Y0} Z`;

  return (
    <div className="flex h-full flex-col justify-center px-6 pt-6">
      <div
        className={`relative z-20 rounded-xl border border-border/80 bg-background/90 p-3 shadow-xs backdrop-blur-xs transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:-translate-y-0.5`}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Animation curve presets"
            className="flex items-center gap-0.5 rounded-lg border bg-muted/70 p-0.5"
          >
            {CURVE_PRESETS.map((preset) => {
              const selected = preset.id === presetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPresetId(preset.id)}
                  className={`rounded-md px-2 py-0.5 text-[10px] font-medium transition-[transform,color,background-color] duration-150 ${EASE_OUT} active:scale-[0.97] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 ${
                    selected
                      ? "bg-background text-(--title,var(--card-foreground)) shadow-2xs ring-1 ring-black/5 dark:ring-white/10"
                      : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-(--title,var(--card-foreground))"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => playCurve(activePreset.css)}
            className={`shrink-0 rounded-md border bg-card px-2 py-0.5 font-mono text-[10px] font-medium text-(--title,var(--card-foreground)) transition-[transform,border-color] duration-150 ${EASE_OUT} active:scale-[0.95] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/25`}
          >
            Replay
          </button>
        </div>

        {/* Live easing track */}
        <div className="relative mb-2 h-6 w-full rounded-md border bg-muted/50 p-1">
          <div
            ref={pillRef}
            className="h-full w-1/4 rounded-sm bg-linear-to-r from-brand-500 to-sky-400 shadow-2xs"
          />
        </div>

        {/* SVG curve plot */}
        <svg
          viewBox="0 0 160 56"
          fill="none"
          className="h-12 w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="sera-motion-stroke"
              x1={SVG_X0}
              y1={SVG_Y0}
              x2={SVG_X1}
              y2={SVG_Y1}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient
              id="sera-motion-fill"
              x1="80"
              y1={SVG_Y1}
              x2="80"
              y2={SVG_Y0}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={`M${SVG_X0} ${SVG_Y0} H${SVG_X1} M${SVG_X0} ${SVG_Y1} H${SVG_X1}`}
            className="stroke-border/70"
            strokeWidth="1"
          />
          <path
            d={`M${SVG_X0} ${SVG_Y0} L${SVG_X1} ${SVG_Y1}`}
            className="stroke-border"
            strokeWidth="1"
            strokeDasharray="2 2"
          />

          {activePreset.id !== "linear" && (
            <>
              <path
                d={`M${SVG_X0} ${SVG_Y0} L${cx1} ${cy1} M${SVG_X1} ${SVG_Y1} L${cx2} ${cy2}`}
                className="stroke-muted-foreground/45"
                strokeWidth="1"
              />
              <circle
                cx={cx1}
                cy={cy1}
                r={2}
                className="fill-background stroke-brand-500"
                strokeWidth="1.25"
              />
              <circle
                cx={cx2}
                cy={cy2}
                r={2}
                className="fill-background stroke-sky-500"
                strokeWidth="1.25"
              />
            </>
          )}

          <path d={areaPath} fill="url(#sera-motion-fill)" />
          <path
            d={curvePath}
            stroke="url(#sera-motion-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx={SVG_X0} cy={SVG_Y0} r="2.25" fill="#3b82f6" />
          <circle cx={SVG_X1} cy={SVG_Y1} r="2.25" fill="#06b6d4" />

          <g ref={playheadRef}>
            <line
              x1={SVG_X0}
              y1={6}
              x2={SVG_X0}
              y2={48}
              className="stroke-foreground/50"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle cx={SVG_X0} cy={6} r={2} className="fill-foreground/70" />
          </g>
        </svg>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] text-muted-foreground">
            {activePreset.css}
          </span>
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
            {DEMO_DURATION_MS}ms
          </span>
        </div>
      </div>
    </div>
  );
}

const CODE_SNIPPET = `import { BentoGrid, BentoCard } from "@/components/bento-grid";
<BentoGrid rowHeight="22rem">
  <BentoCard href="/docs" />
</BentoGrid>`;

function SourceCodePreview() {
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(CODE_SNIPPET).catch(() => {});
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex h-full items-center px-6 pt-6">
      <div
        className={`relative z-20 w-full overflow-hidden rounded-xl border border-border/80 bg-background/90 shadow-xs backdrop-blur-xs transition-transform duration-200 ${EASE_OUT} motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/bento:-translate-y-0.5`}
      >
        <div className="flex items-center justify-between border-b px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-400/85" />
            <span className="size-2 rounded-full bg-amber-400/85" />
            <span className="size-2 rounded-full bg-emerald-400/85" />
            <span className="ml-2 font-mono text-[10px] text-muted-foreground">
              bento-grid.tsx
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`relative inline-flex h-5 w-13 items-center justify-center rounded border bg-card font-mono text-[10px] text-muted-foreground transition-[transform,color,border-color] duration-150 ${EASE_OUT} active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/20 [@media(hover:hover)_and_(pointer:fine)]:hover:text-(--title,var(--card-foreground))`}
          >
            <span
              className={`transition-[opacity,transform,filter] duration-200 ${EASE_OUT} ${
                copied
                  ? "pointer-events-none absolute scale-95 opacity-0 blur-[2px]"
                  : "scale-100 opacity-100 blur-0"
              }`}
            >
              Copy
            </span>
            <span
              className={`text-emerald-600 dark:text-emerald-400 transition-[opacity,transform,filter] duration-200 ${EASE_OUT} ${
                copied
                  ? "scale-100 opacity-100 blur-0"
                  : "pointer-events-none absolute scale-95 opacity-0 blur-[2px]"
              }`}
            >
              Copied
            </span>
          </button>
        </div>

        <pre className="overflow-hidden px-3 py-2.5 font-mono text-[11px] leading-relaxed text-muted-foreground">
          <code>
            <span className="mr-3 select-none tabular-nums text-muted-foreground/40">1</span>
            <span className="text-violet-600 dark:text-violet-400">import</span>{" "}
            {"{ BentoGrid, BentoCard }"}{" "}
            <span className="text-violet-600 dark:text-violet-400">from</span>{" "}
            <span className="text-emerald-600 dark:text-emerald-400">
              &quot;@/components/bento-grid&quot;
            </span>
            {";\n"}
            <span className="mr-3 select-none tabular-nums text-muted-foreground/40">2</span>
            <span className="text-sky-600 dark:text-sky-400">
              &lt;BentoGrid
            </span>{" "}
            <span className="text-amber-600 dark:text-amber-400">
              rowHeight
            </span>
            =
            <span className="text-emerald-600 dark:text-emerald-400">
              &quot;22rem&quot;
            </span>
            <span className="text-sky-600 dark:text-sky-400">&gt;</span>
            {"\n"}
            <span className="mr-3 select-none tabular-nums text-muted-foreground/40">3</span>
            {"  "}
            <span className="text-sky-600 dark:text-sky-400">
              &lt;BentoCard
            </span>{" "}
            <span className="text-amber-600 dark:text-amber-400">href</span>=
            <span className="text-emerald-600 dark:text-emerald-400">
              &quot;/docs&quot;
            </span>{" "}
            <span className="text-sky-600 dark:text-sky-400">/&gt;</span>
            {"\n"}
            <span className="mr-3 select-none tabular-nums text-muted-foreground/40">4</span>
            <span className="text-sky-600 dark:text-sky-400">
              &lt;/BentoGrid&gt;
            </span>
          </code>
        </pre>
      </div>
    </div>
  );
}

const features: BentoCardProps[] = [
  {
    name: "Beautiful Reusable React Components",
    description:
      "Versatile collection of pre-designed React and Next.js components based on JSX. From dynamic forms to interactive dashboards, Sera UI offers modular, reusable building blocks to accelerate your workflow and enhance project efficiency.",
    href: "/docs/button",
    cta: "Browse components",
    className: "lg:col-span-4 has-[button:active]:active:scale-100",
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(42,124,255,0.1),transparent_70%)] dark:bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(106,158,255,0.14),transparent_70%)]" />
    ),
    children: <ComponentsPreview />,
  },
  {
    name: "Highly-Customizable with Tailwind CSS",
    description:
      "Effortlessly style and theme your UI with Tailwind CSS. Leverage utility-first classes and flexible configurations to create pixel-perfect, brand-aligned designs without writing custom CSS, saving time and ensuring consistency.",
    href: "/docs/installation",
    cta: "Read setup guide",
    className: "lg:col-span-5 has-[button:active]:active:scale-100",
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(168,85,247,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(192,132,252,0.12),transparent_70%)]" />
    ),
    children: <TailwindPreview />,
  },
  {
    name: "200+ Unique UI Components",
    description:
      "Access a diverse set of over 100 customizable UI components. Seamlessly integrated and scalable, these elements enhance your application's visual appeal and functionality, simplifying asset management.",
    href: "/docs",
    cta: "Explore catalog",
    className: "lg:col-span-5",
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(16,185,129,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(52,211,153,0.12),transparent_70%)]" />
    ),
    children: <CatalogPreview />,
  },
  {
    name: "Multi-framework Support with JSX",
    description:
      "Sera UI supports multiple frameworks and based on JSX, including React and Next.js, offering flexible integration for diverse projects. Its modular design ensures compatibility and ease of use across various development environments.",
    href: "/docs/installation",
    cta: "View setup",
    className: "lg:col-span-4",
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(244,63,94,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(251,113,133,0.12),transparent_70%)]" />
    ),
    children: <FrameworksPreview />,
  },
  {
    name: "Engaging Animations Powered by Framer Motion",
    description:
      "Captivate users with fluid animations and transitions using Framer Motion. Sera UI delivers seamless micro-interactions and striking page transitions, balancing accessibility and performance to elevate user engagement.",
    href: "/docs/drawer",
    cta: "See animated UI",
    className: "lg:col-span-4 has-[button:active]:active:scale-100",
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(59,130,246,0.09),transparent_70%)] dark:bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(96,165,250,0.13),transparent_70%)]" />
    ),
    children: <MotionPreview />,
  },
  {
    name: "Developer-Centric Design for Scalability",
    description:
      "Built for developers, Sera UI emphasizes clean, modular, and extensible code. From startup MVPs to enterprise applications, it scales effortlessly, supporting rapid development and long-term maintainability.",
    href: "/docs/bento-grid",
    cta: "Inspect a component",
    className: "lg:col-span-5 has-[button:active]:active:scale-100",
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(99,102,241,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,rgba(129,140,248,0.12),transparent_70%)]" />
    ),
    children: <SourceCodePreview />,
  },
];

export function FeatureSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [inView, setInView] = React.useState(false);
  const [settled, setSettled] = React.useState(false);

  React.useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!inView || settled) return;
    const timer = window.setTimeout(() => {
      setSettled(true);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [inView, settled]);

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-(--title,var(--foreground)) sm:text-4xl">
          Key Features of Sera UI
        </h2>
      </div>

      <BentoGrid className="lg:grid-cols-9" rowHeight="minmax(22rem, auto)">
        {features.map(({ className, ...feature }, index) => (
          <BentoCard
            key={feature.name}
            {...feature}
            style={settled ? undefined : { transitionDelay: `${index * 45}ms` }}
            className={`${className ?? ""} ${
              settled
                ? ""
                : `transition-[opacity,transform,box-shadow,border-color] duration-[280ms] ${EASE_OUT} motion-reduce:duration-150 motion-reduce:translate-y-0 ${
                    inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`
            }`.trim()}
          />
        ))}
      </BentoGrid>
    </section>
  );
}
