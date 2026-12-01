import { AnimatedBadge } from "./animatedbadge";

const SparkleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9.94 10.06 4 12l5.94 1.94L12 20l2.06-6.06L20 12l-5.94-1.94L12 4z" />
  </svg>
);
const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default function AnimatedBadgeView() {
  return (
    <div className="flex flex-col items-center gap-4">
      <AnimatedBadge
        size="lg"
        leadingIcon={<SparkleIcon />}
        trailingIcon={<ArrowRightIcon />}
      >
        Introducing Sera UI 2.0
      </AnimatedBadge>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <AnimatedBadge color="brand">New</AnimatedBadge>
        <AnimatedBadge color="success">Live</AnimatedBadge>
        <AnimatedBadge color="warning">Beta</AnimatedBadge>
      </div>
    </div>
  );
}
