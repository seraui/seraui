import { ShimmerButton } from "./shimmer";

export default function ShimmerView() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <ShimmerButton>Shimmer Button</ShimmerButton>
        <ShimmerButton variant="outline">Shimmer Button</ShimmerButton>
        <ShimmerButton variant="ghost">Shimmer Button</ShimmerButton>
      </div>
      <p className="shimmer text-sm text-muted-foreground">
        Generating response&hellip;
      </p>
    </div>
  );
}
