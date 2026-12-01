import { AnimatedBadge } from "../animatedbadge";

export default function AnimatedBadgeColors() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AnimatedBadge color="default">Default</AnimatedBadge>
      <AnimatedBadge color="brand">Brand</AnimatedBadge>
      <AnimatedBadge color="success">Success</AnimatedBadge>
      <AnimatedBadge color="warning">Warning</AnimatedBadge>
      <AnimatedBadge color="destructive">Destructive</AnimatedBadge>
      <AnimatedBadge color="info">Info</AnimatedBadge>
      <AnimatedBadge color="neutral">Neutral</AnimatedBadge>
      <AnimatedBadge color="#d946ef">Custom #d946ef</AnimatedBadge>
    </div>
  );
}
