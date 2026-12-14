import { AnimatedBadge } from "../animatedbadge";

export default function AnimatedBadgeSpeed() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AnimatedBadge color="brand" speed={1.5}>Fast (1.5s)</AnimatedBadge>
      <AnimatedBadge color="brand">Default (3s)</AnimatedBadge>
      <AnimatedBadge color="brand" speed={6}>Slow (6s)</AnimatedBadge>
    </div>
  );
}
