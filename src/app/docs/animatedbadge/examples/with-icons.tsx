import { AnimatedBadge } from "../animatedbadge";
import { AlertIcon, ArrowRightIcon, Dot, RocketIcon, SparkleIcon } from "./icons";

export default function AnimatedBadgeIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AnimatedBadge color="brand" leadingIcon={<SparkleIcon />}>
        AI powered
      </AnimatedBadge>
      <AnimatedBadge color="success" leadingIcon={<Dot />}>
        All systems normal
      </AnimatedBadge>
      <AnimatedBadge color="destructive" leadingIcon={<AlertIcon />}>
        Incident
      </AnimatedBadge>
      <AnimatedBadge leadingIcon={<RocketIcon />} trailingIcon={<ArrowRightIcon />}>
        Launch week
      </AnimatedBadge>
    </div>
  );
}
