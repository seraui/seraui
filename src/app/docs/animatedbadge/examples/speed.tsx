import { AnimatedBadge } from "../animatedbadge";

export default function AnimatedBadgeSpeed() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AnimatedBadge color="brand" speed={4}>Fast (4s)</AnimatedBadge>
      <AnimatedBadge color="brand">Default (8s)</AnimatedBadge>
      <AnimatedBadge color="brand" speed={16}>Slow (16s)</AnimatedBadge>
    </div>
  );
}
