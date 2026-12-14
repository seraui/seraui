"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface VideoTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Text shown through the video. Use "\n" for more than one line. */
  children: string;
  /** Video (or .gif) URL. Without it, a theme gradient fills the letters. */
  src?: string;
  /** Extra sources, for example webm next to mp4. */
  sources?: Array<{ src: string; type: string }>;
  poster?: string;
  /** Fixed font size in px. By default the text is fitted to the box. */
  fontSize?: number;
  fontWeight?: number | string;
  fontFamily?: string;
  /** Letter spacing in em. */
  letterSpacing?: number;
  uppercase?: boolean;
  /** Space kept around the text, in px, when fitting. */
  padding?: number;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  preload?: "auto" | "metadata" | "none";
  as?: React.ElementType;
  onVideoLoad?: () => void;
  onVideoError?: (event: Event) => void;
}

const DEFAULT_FONT =
  "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const LINE_HEIGHT = 1.05;
const EMPTY_SOURCES: Array<{ src: string; type: string }> = [];

function VideoText({
  children,
  src,
  sources = EMPTY_SOURCES,
  poster,
  fontSize,
  fontWeight = 800,
  fontFamily = DEFAULT_FONT,
  letterSpacing = 0,
  uppercase = false,
  padding = 8,
  autoPlay = true,
  muted = true,
  loop = true,
  preload = "auto",
  as: Component = "div",
  onVideoLoad,
  onVideoError,
  className,
  ...props
}: VideoTextProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const imgRef = React.useRef<HTMLImageElement>(null);
  const [box, setBox] = React.useState({ w: 0, h: 0 });
  const [loaded, setLoaded] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  const text = uppercase ? children.toUpperCase() : children;
  const lines = React.useMemo(() => text.split("\n"), [text]);
  const isGif = !!src && /\.gif($|\?)/i.test(src);
  const hasMedia = !!src || sources.length > 0;
  const sourcesKey = React.useMemo(
    () => sources.map((s) => `${s.src}:${s.type}`).join("|"),
    [sources]
  );

  // Reset media state when the source changes.
  React.useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src, sourcesKey]);

  // Follow the box's own size, not the window.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Measure again when web fonts finish loading, so the fit uses the real font.
  React.useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => {
      const el = rootRef.current;
      if (live && el) setBox({ w: el.clientWidth, h: el.clientHeight });
    });
    return () => {
      live = false;
    };
  }, [fontFamily, fontWeight]);

  const size = React.useMemo(() => {
    if (fontSize) return fontSize;
    if (!box.w || !box.h) return 0;
    const availW = Math.max(box.w - padding * 2, 1);
    const availH = Math.max(box.h - padding * 2, 1);
    let widest = 0;
    if (typeof document !== "undefined") {
      const ctx = document.createElement("canvas").getContext("2d");
      if (ctx) {
        ctx.font = `${fontWeight} 100px ${fontFamily}`;
        widest = Math.max(
          ...lines.map(
            (l) => ctx.measureText(l).width + letterSpacing * 100 * l.length
          )
        );
      }
    }
    if (!widest || widest <= 0) widest = Math.max(...lines.map((l) => l.length)) * 60;
    widest = Math.max(widest, 1);
    const byWidth = (availW / widest) * 100;
    const byHeight = availH / (lines.length * LINE_HEIGHT);
    return Math.max(0, Math.floor(Math.min(byWidth, byHeight)));
  }, [fontSize, box, padding, lines, fontWeight, fontFamily, letterSpacing]);

  // The clip is an inline SVG <clipPath> holding the text, used through the CSS
  // clip-path property. It lives in the page, so it uses the page's own fonts.
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `video-text-clip-${uid}`;
  const lineHeight = size * LINE_HEIGHT;
  const startY = box.h / 2 - ((lines.length - 1) * lineHeight) / 2;

  // Subscribe to prefers-reduced-motion changes.
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Respect reduced motion: show the first frame instead of playing.
  React.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (autoPlay && !prefersReducedMotion) v.play().catch(() => {});
    else v.pause();
  }, [autoPlay, prefersReducedMotion, src, sourcesKey]);

  const handleLoad = React.useCallback(() => {
    setLoaded(true);
    onVideoLoad?.();
  }, [onVideoLoad]);

  // Handle already-cached media that may not fire onLoad/onLoadedData after hydration.
  React.useEffect(() => {
    if (loaded || failed || !hasMedia) return;
    if (isGif) {
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0) handleLoad();
    } else {
      const v = videoRef.current;
      if (v && v.readyState >= 2) handleLoad();
    }
  }, [loaded, failed, hasMedia, isGif, src, sourcesKey, handleLoad]);

  const showMedia = hasMedia && !failed;

  return (
    <Component
      ref={rootRef}
      data-slot="video-text"
      role="img"
      aria-label={children.replace(/\n/g, " ")}
      className={cn("relative h-full min-h-24 w-full overflow-hidden", className)}
      {...props}
    >
      {showMedia && size > 0 && (
        <p
          aria-hidden="true"
          data-slot="video-text-fallback"
          className={cn(
            "pointer-events-none absolute inset-x-0 m-0 select-none whitespace-nowrap text-center transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:duration-200",
            poster ? "text-transparent" : "text-muted-foreground/25",
            loaded ? "opacity-0" : "opacity-100"
          )}
          style={{
            top: box.h / 2 - (lines.length * size * LINE_HEIGHT) / 2,
            fontSize: size,
            lineHeight: LINE_HEIGHT,
            fontWeight,
            fontFamily,
            letterSpacing: `${letterSpacing}em`,
            ...(poster
              ? {
                  backgroundImage: `url("${poster}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                }
              : null),
          }}
        >
          {lines.map((l, i) => (
            <React.Fragment key={i}>
              {i > 0 && <br />}
              {l}
            </React.Fragment>
          ))}
        </p>
      )}
      {size > 0 && (
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute">
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              {lines.map((l, i) => (
                <text
                  key={i}
                  x={box.w / 2}
                  y={startY + i * lineHeight}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ fontSize: size, fontWeight, fontFamily, letterSpacing: `${letterSpacing}em` }}
                >
                  {l}
                </text>
              ))}
            </clipPath>
          </defs>
        </svg>
      )}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          !showMedia && "bg-linear-to-br from-primary via-primary/70 to-primary/30"
        )}
        style={size > 0 ? { clipPath: `url(#${clipId})` } : { visibility: "hidden" }}
      >
        {showMedia && (
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:duration-200",
              loaded ? "opacity-100" : "opacity-0"
            )}
          >
            {isGif ? (
              <img
                ref={imgRef}
                src={src}
                alt=""
                onLoad={handleLoad}
                onError={() => setFailed(true)}
                className="size-full object-cover"
              />
            ) : (
              <video
                ref={videoRef}
                src={src}
                poster={poster}
                autoPlay={autoPlay && !prefersReducedMotion}
                muted={muted}
                loop={loop}
                preload={preload}
                playsInline
                tabIndex={-1}
                onLoadedData={handleLoad}
                onError={(e) => {
                  setFailed(true);
                  onVideoError?.(e.nativeEvent);
                }}
                className="size-full object-cover"
              >
                {sources.map((s) => (
                  <source key={s.src} src={s.src} type={s.type} />
                ))}
              </video>
            )}
          </div>
        )}
      </div>
    </Component>
  );
}

export { VideoText };
export default VideoText;
