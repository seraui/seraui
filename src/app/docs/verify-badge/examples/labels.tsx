import { VerifyBadge } from "../verify-badge";

export default function VerifyBadgeLabels() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <VerifyBadge type="basic" label="Verified email" />
      <VerifyBadge type="gold" label="Top seller" />
      <VerifyBadge type="premium" label="Official partner" />
      <VerifyBadge type="basic" showLabel={false} />
      <VerifyBadge type="gold" showLabel={false} />
      <VerifyBadge type="premium" showLabel={false} />
    </div>
  );
}
