import { VerifyBadge, VerifyIcon } from "./verify-badge";

export default function VerifyBadgeView() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <VerifyBadge type="basic" />
        <VerifyBadge type="gold" />
        <VerifyBadge type="premium" />
      </div>
      <p className="flex items-center gap-1 text-lg font-semibold text-title">
        Sera UI
        <VerifyIcon type="basic" />
      </p>
    </div>
  );
}
