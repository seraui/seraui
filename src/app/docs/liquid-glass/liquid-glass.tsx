"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Liquid glass: a surface that bends and splits the light behind it.
 *
 * - Chromium browsers get the full effect: an SVG filter used as a
 *   `backdrop-filter` shifts the red, green and blue of the background by
 *   different amounts near the edges.
 * - Safari and Firefox cannot use an SVG filter there, so they get a
 *   lens look made from plain CSS: a clear center, blurred edges and a faint
 *   red and blue fringe at the rim.
 */

export const liquidGlassPresets = {
  subtle: {
    backgroundOpacity: 0.06,
    saturation: 1.1,
    brightness: 55,
    blur: 8,
    displace: 0.3,
    distortionScale: -80,
    redOffset: -2,
    greenOffset: 6,
    blueOffset: 12,
    mixBlendMode: "difference",
  },
  default: {
    backgroundOpacity: 0.1,
    saturation: 1.4,
    brightness: 55,
    blur: 10,
    displace: 0.5,
    distortionScale: -160,
    redOffset: 0,
    greenOffset: 8,
    blueOffset: 16,
    mixBlendMode: "difference",
  },
  bold: {
    backgroundOpacity: 0.18,
    saturation: 1.8,
    brightness: 60,
    blur: 12,
    displace: 0.8,
    distortionScale: -240,
    redOffset: 6,
    greenOffset: 12,
    blueOffset: 24,
    mixBlendMode: "screen",
  },
  ghost: {
    backgroundOpacity: 0,
    saturation: 1,
    brightness: 55,
    blur: 6,
    displace: 0,
    distortionScale: 0,
    redOffset: 0,
    greenOffset: 0,
    blueOffset: 0,
    mixBlendMode: "difference",
  },
} as const;

export type LiquidGlassVariant = keyof typeof liquidGlassPresets;

const surfaceDefaults = {
  borderRadius: 20,
  borderWidth: 0.07,
  opacity: 0.93,
  xChannel: "R" as Channel,
  yChannel: "G" as Channel,
};

type Channel = "R" | "G" | "B" | "A";

type SurfaceOptions = {
  /** Corner radius in pixels. */
  borderRadius?: number;
  /** Width of the bending edge, as a share of the shorter side. */
  borderWidth?: number;
  /** Brightness of the middle of the displacement map (0-100). */
  brightness?: number;
  /** Opacity of the middle of the displacement map (0-1). */
  opacity?: number;
  /** Blur of the displacement map, in pixels. */
  blur?: number;
  /** Blur applied to the final result, in pixels. */
  displace?: number;
  /** Strength of the white (or black in dark mode) veil, 0-1. */
  backgroundOpacity?: number;
  /** Colour saturation of what shows through. */
  saturation?: number;
  /** How far the edge bends the background. Negative bends inward. */
  distortionScale?: number;
  redOffset?: number;
  greenOffset?: number;
  blueOffset?: number;
  xChannel?: Channel;
  yChannel?: Channel;
  mixBlendMode?: string;
  /** Any CSS colour. Gives the glass a coloured tint. */
  tint?: string;
};

export type LiquidGlassProps = Omit<React.ComponentProps<"div">, "children"> &
  SurfaceOptions & {
    variant?: LiquidGlassVariant;
    /** Adds a soft highlight that follows the pointer. */
    shine?: boolean;
    children?: React.ReactNode;
  };

function supportsSvgBackdrop() {
  if (typeof navigator === "undefined" || typeof CSS === "undefined") return false;
  const chromium = /Chrome|Chromium|CriOS|Edg\//.test(navigator.userAgent);
  return chromium && CSS.supports("backdrop-filter", "blur(1px)");
}

function defined<T extends object>(value: T): Partial<T> {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined)) as Partial<T>;
}

function LiquidGlass({
  variant = "default",
  shine = true,
  tint,
  className,
  style,
  children,
  onPointerMove,
  ref: forwardedRef,
  borderRadius,
  borderWidth,
  brightness,
  opacity,
  blur,
  displace,
  backgroundOpacity,
  saturation,
  distortionScale,
  redOffset,
  greenOffset,
  blueOffset,
  xChannel,
  yChannel,
  mixBlendMode,
  ...props
}: LiquidGlassProps) {
  const v = {
    ...surfaceDefaults,
    ...liquidGlassPresets[variant],
    ...defined({
      borderRadius,
      borderWidth,
      brightness,
      opacity,
      blur,
      displace,
      backgroundOpacity,
      saturation,
      distortionScale,
      redOffset,
      greenOffset,
      blueOffset,
      xChannel,
      yChannel,
      mixBlendMode,
    }),
  };

  const id = React.useId().replace(/:/g, "");
  const filterId = `lg-filter-${id}`;
  const redId = `lg-red-${id}`;
  const blueId = `lg-blue-${id}`;

  const ref = React.useRef<HTMLDivElement>(null);
  // Keep our own ref and still honour a ref passed by the consumer.
  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef],
  );
  const [size, setSize] = React.useState({ w: 0, h: 0 });
  const [full, setFull] = React.useState(false);

  // Decide after mount, so the server and the first render match.
  React.useEffect(() => setFull(supportsSvgBackdrop()), []);

  // The displacement map must have the size of the element.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !full) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize((s) => {
        const w = Math.round(r.width);
        const h = Math.round(r.height);
        return s.w === w && s.h === h ? s : { w, h };
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [full]);

  const map = React.useMemo(() => {
    const w = size.w || 200;
    const h = size.h || 80;
    const edge = Math.min(w, h) * (v.borderWidth * 0.5);
    const svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="${redId}" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient>
<linearGradient id="${blueId}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient>
</defs>
<rect width="${w}" height="${h}" fill="black"/>
<rect width="${w}" height="${h}" rx="${v.borderRadius}" fill="url(#${redId})"/>
<rect width="${w}" height="${h}" rx="${v.borderRadius}" fill="url(#${blueId})" style="mix-blend-mode:${v.mixBlendMode}"/>
<rect x="${edge}" y="${edge}" width="${w - edge * 2}" height="${h - edge * 2}" rx="${v.borderRadius}" fill="hsl(0 0% ${v.brightness}% / ${v.opacity})" style="filter:blur(${v.blur}px)"/>
</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }, [size, v.borderWidth, v.borderRadius, v.mixBlendMode, v.brightness, v.opacity, v.blur, redId, blueId]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event);
    if (!shine) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--lg-x", `${event.clientX - r.left}px`);
    el.style.setProperty("--lg-y", `${event.clientY - r.top}px`);
  }

  const frost = v.backgroundOpacity;
  // Fallback: the center stays clear (only color and brightness change); the blur
  // is limited to a ring around the edge, which imitates the bending of the real effect.
  const frostedFilter = `saturate(${Math.max(v.saturation, 1.3)}) brightness(1.05)`;
  const rimBlur = `blur(${Math.max(6, Math.round(v.blur * 0.9))}px) saturate(${Math.max(v.saturation, 1.6)}) brightness(1.1)`;
  const rimWidth = Math.max(10, Math.round(Math.min(size.w || 80, size.h || 40) * 0.3));
  const surface: React.CSSProperties & { "--lg-frost": number } = {
    borderRadius: v.borderRadius,
    "--lg-frost": frost,
    ...(tint && {
      backgroundColor: `color-mix(in oklab, ${tint} ${Math.max(frost * 100, 24)}%, transparent)`,
    }),
    ...(full
      ? { backdropFilter: `url(#${filterId}) saturate(${v.saturation})` }
      : {
          backdropFilter: frostedFilter,
          WebkitBackdropFilter: frostedFilter,
        }),
    ...style,
  };

  const scales = [v.redOffset, v.greenOffset, v.blueOffset].map((o) => v.distortionScale + o);

  return (
    <div
      ref={setRef}
      data-slot="liquid-glass"
      data-variant={variant}
      className={cn(
        "group/glass relative flex items-center justify-center overflow-hidden",
        // veil: white in light mode, black in dark mode
        "bg-[hsl(0_0%_100%/var(--lg-frost))] dark:bg-[hsl(0_0%_0%/var(--lg-frost))]",
        // edge light and soft drop shadow
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.55),inset_0_0_2px_1px_rgb(0_0_0/0.14),inset_0_0_10px_4px_rgb(0_0_0/0.08),0_8px_24px_rgb(17_17_26/0.14)]",
        "dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.4),inset_0_0_2px_1px_rgb(255_255_255/0.3),inset_0_0_10px_4px_rgb(255_255_255/0.12),0_8px_24px_rgb(0_0_0/0.35)]",
        !full && "border border-white/30",
        className,
      )}
      style={surface}
      onPointerMove={handlePointerMove}
      {...props}
    >
      {full && (
        <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-0" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
              <feImage href={map} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
              {(["red", "green", "blue"] as const).map((channel, i) => (
                <React.Fragment key={channel}>
                  <feDisplacementMap in="SourceGraphic" in2="map" scale={scales[i]} xChannelSelector={v.xChannel} yChannelSelector={v.yChannel} result={`disp-${channel}`} />
                  <feColorMatrix
                    in={`disp-${channel}`}
                    type="matrix"
                    values={
                      channel === "red"
                        ? "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                        : channel === "green"
                          ? "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                          : "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                    }
                    result={channel}
                  />
                </React.Fragment>
              ))}
              <feBlend in="red" in2="green" mode="screen" result="rg" />
              <feBlend in="rg" in2="blue" mode="screen" result="rgb" />
              <feGaussianBlur in="rgb" stdDeviation={v.displace} />
            </filter>
          </defs>
        </svg>
      )}

      {!full && (
        <>
          <span
            aria-hidden="true"
            data-slot="liquid-glass-rim"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              padding: rimWidth,
              backdropFilter: rimBlur,
              WebkitBackdropFilter: rimBlur,
              WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_3px_0_4px_-1px_rgb(255_90_90/0.45),inset_-3px_0_4px_-1px_rgb(90_130_255/0.45),inset_0_2px_3px_-1px_rgb(255_255_255/0.45)]"
          />
        </>
      )}

      {shine && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/glass motion-reduce:transition-none:opacity-100 motion-reduce:hidden"
          style={{
            background:
              "radial-gradient(110px circle at var(--lg-x, 50%) var(--lg-y, 0%), rgb(255 255 255 / 0.32), transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[inherit]">{children}</div>
    </div>
  );
}

const liquidGlassButtonVariants = cva(
  "inline-flex cursor-pointer select-none items-center justify-center outline-none transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 active:scale-95 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        icon: "size-10",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const liquidGlassPadding = cva("", {
  variants: {
    size: {
      sm: "px-3 py-1.5",
      md: "px-4 py-2",
      lg: "px-6 py-3",
      icon: "size-full",
    },
  },
  defaultVariants: { size: "md" },
});

export type LiquidGlassButtonProps = Omit<React.ComponentProps<"button">, "color"> &
  VariantProps<typeof liquidGlassButtonVariants> &
  SurfaceOptions & {
    variant?: LiquidGlassVariant;
    shine?: boolean;
    /** Classes for the text, for example to change its colour. */
    textClassName?: string;
  };

function LiquidGlassButton({
  variant = "default",
  size = "md",
  shine,
  textClassName,
  className,
  children,
  type = "button",
  style,
  // surface options go to the glass, everything else to the button
  borderRadius,
  borderWidth,
  brightness,
  opacity,
  blur,
  displace,
  backgroundOpacity,
  saturation,
  distortionScale,
  redOffset,
  greenOffset,
  blueOffset,
  xChannel,
  yChannel,
  mixBlendMode,
  tint,
  ...props
}: LiquidGlassButtonProps) {
  const radius = borderRadius ?? 20;
  return (
    <button
      data-slot="liquid-glass-button"
      type={type}
      className={cn(liquidGlassButtonVariants({ size }), className)}
      style={{ borderRadius: radius, ...style }}
      {...props}
    >
      <LiquidGlass
        variant={variant}
        shine={shine}
        tint={tint}
        className={liquidGlassPadding({ size })}
        borderRadius={radius}
        {...defined({
          borderWidth,
          brightness,
          opacity,
          blur,
          displace,
          backgroundOpacity,
          saturation,
          distortionScale,
          redOffset,
          greenOffset,
          blueOffset,
          xChannel,
          yChannel,
          mixBlendMode,
        })}
      >
        <span className={cn("font-semibold text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.4)]", textClassName)}>{children}</span>
      </LiquidGlass>
    </button>
  );
}

export { LiquidGlass, LiquidGlassButton, liquidGlassButtonVariants };
export default LiquidGlassButton;
