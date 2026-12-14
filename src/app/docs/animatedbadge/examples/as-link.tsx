import { AnimatedBadge } from "../animatedbadge";
import { ArrowRightIcon, SparkleIcon } from "./icons";

export default function AnimatedBadgeLink() {
  return (
    <AnimatedBadge
      asChild
      color="brand"
      size="lg"
      leadingIcon={<SparkleIcon />}
      trailingIcon={<ArrowRightIcon />}
    >
      <a href="#">See what&apos;s new</a>
    </AnimatedBadge>
  );
}
