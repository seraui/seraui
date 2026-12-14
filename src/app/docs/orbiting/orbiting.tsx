"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// Skills orbiting a central hub. Rotation is pure CSS (no per-frame React
// state), tiles counter-rotate to stay upright, and sizing follows the
// container width so it works in any column.

export type OrbitingSkill = {
  id?: string;
  /** Accessible name and hover label. */
  label: string;
  /** Icon rendered inside the tile. Use `currentColor` to follow `color`. */
  icon: React.ReactNode;
  /** Accent color for the icon and the hover glow. Any CSS color. */
  color?: string;
};

export type OrbitingRing = {
  skills: OrbitingSkill[];
  /** Ring diameter as a percent of the container. Default 50 then 88. */
  size?: number;
  /** Seconds per full revolution. Default 24. */
  duration?: number;
  /** Orbit counter-clockwise. Default false. */
  reverse?: boolean;
  /** Starting angle in degrees (-90 is 12 o'clock). Default -90. */
  startAngle?: number;
};

export type OrbitingSkillsProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** One or more rings of skills, inner ring first. */
  rings: OrbitingRing[];
  /** Content rendered in the center hub. */
  center?: React.ReactNode;
  /** Accessible label for the figure. Default "Orbiting skills". */
  label?: string;
  /** Pause rotation on hover and keyboard focus. Default true. */
  pauseOnHover?: boolean;
  /** Draw the guide circles. Default true. */
  showTracks?: boolean;
  /** Show the label pill for a skill on hover or focus. Default true. */
  showLabels?: boolean;
};

const defaultSizes = [50, 88];

function OrbitingSkills({
  rings,
  center,
  label = "Orbiting skills",
  pauseOnHover = true,
  showTracks = true,
  showLabels = true,
  className,
  ...props
}: OrbitingSkillsProps) {
  return (
    <figure
      data-slot="orbiting-skills"
      aria-label={label}
      className={cn(
        "@container relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden",
        pauseOnHover &&
          "[@media(hover:hover)]:[&:hover_[data-orbit-anim]]:[animation-play-state:paused] [&:focus-within_[data-orbit-anim]]:[animation-play-state:paused]",
        "motion-reduce:[&_[data-orbit-anim]]:![animation:none]",
        className,
      )}
      {...props}
    >
      {rings.map((ring, ringIndex) => {
        const size = ring.size ?? defaultSizes[ringIndex] ?? 50 + ringIndex * 19;
        const duration = ring.duration ?? 24 + ringIndex * 10;
        const start = ring.startAngle ?? -90;
        const direction = ring.reverse ? "reverse" : "normal";
        const count = ring.skills.length;

        return (
          <div
            key={ringIndex}
            data-slot="orbiting-ring"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: `${size}%`, height: `${size}%` }}
          >
            {showTracks && (
              <span
                aria-hidden
                className="border-border absolute inset-0 rounded-full border border-dashed"
              />
            )}
            <div
              data-orbit-anim
              className="animate-orbit-spin absolute inset-0"
              style={{ animationDuration: `${duration}s`, animationDirection: direction }}
            >
              {ring.skills.map((skill, i) => {
                const angle = ((start + (360 / count) * i) * Math.PI) / 180;
                const x = 50 + 50 * Math.cos(angle);
                const y = 50 + 50 * Math.sin(angle);
                return (
                  <div
                    key={skill.id ?? skill.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div
                      data-orbit-anim
                      className="animate-orbit-spin"
                      style={{
                        animationDuration: `${duration}s`,
                        animationDirection: ring.reverse ? "normal" : "reverse",
                      }}
                    >
                      <button
                        type="button"
                        aria-label={skill.label}
                        data-slot="orbiting-skill"
                        style={
                          {
                            color: skill.color,
                            "--skill-color": skill.color ?? "var(--primary)",
                          } as React.CSSProperties
                        }
                        className="group bg-card text-foreground border-border focus-visible:ring-ring/50 relative flex size-[max(2rem,11cqw)] cursor-pointer items-center justify-center rounded-full border p-[2.2cqw] shadow-sm transition-[scale,box-shadow] duration-200 ease-out outline-none hover:scale-110 active:scale-95 hover:shadow-[0_0_18px_color-mix(in_oklch,var(--skill-color)_45%,transparent)] focus-visible:scale-110 focus-visible:ring-[3px] [&_svg]:size-full"
                      >
                        {skill.icon}
                        {showLabels && (
                          <span
                            aria-hidden
                            className="bg-popover text-popover-foreground border-border pointer-events-none absolute top-full mt-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            {skill.label}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {center && (
        <div
          data-slot="orbiting-center"
          className="bg-card text-foreground border-border absolute top-1/2 left-1/2 flex size-[16cqw] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border p-[3.5cqw] shadow-md [&_svg]:size-full"
        >
          {center}
        </div>
      )}
    </figure>
  );
}

export { OrbitingSkills };
export default OrbitingSkills;
