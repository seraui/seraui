import { VerifyBadge } from "../verify-badge";

export default function VerifyBadgeSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {(["basic", "gold", "premium"] as const).map((type) => (
        <div key={type} className="flex flex-wrap items-center justify-center gap-3">
          <VerifyBadge type={type} size="sm" />
          <VerifyBadge type={type} size="md" />
          <VerifyBadge type={type} size="lg" />
        </div>
      ))}
    </div>
  );
}
