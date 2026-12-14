import { AnimatedBadge } from "../animatedbadge";

export default function AnimatedBadgeSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AnimatedBadge size="sm">Small</AnimatedBadge>
      <AnimatedBadge size="md">Medium</AnimatedBadge>
      <AnimatedBadge size="lg">Large</AnimatedBadge>
    </div>
  );
}
