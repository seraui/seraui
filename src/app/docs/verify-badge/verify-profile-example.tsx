import { VerifyBadge, VerifyIcon } from "./verify-badge";

export default function VerifyProfileExample() {
  return (
    <div className="w-full max-w-sm rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <span className="flex size-14 items-center justify-center rounded-full bg-linear-to-b from-brand-400 to-brand-500 text-lg font-semibold text-white">
            MR
          </span>
          <span className="absolute -right-0.5 -bottom-0.5 flex rounded-full bg-card p-0.5">
            <VerifyIcon type="premium" className="size-5" label="Premium contributor" />
          </span>
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1 font-semibold text-title">
            Mahmud Rahman <VerifyIcon type="gold" />
          </p>
          <p className="text-sm text-muted-foreground">Full-stack JS developer</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        <VerifyBadge type="basic" size="sm" label="Email" />
        <VerifyBadge type="gold" size="sm" label="Top seller" />
        <VerifyBadge type="premium" size="sm" label="Partner" />
      </div>
    </div>
  );
}
