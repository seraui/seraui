import { VerifyIcon } from "../verify-badge";

export default function VerifyIconExample() {
  return (
    <div className="flex flex-col items-center gap-3 text-title">
      <p className="flex items-center gap-1 text-sm font-medium">
        Sarah Chen <VerifyIcon type="basic" />
      </p>
      <p className="flex items-center gap-1 text-lg font-semibold">
        Acme Studio <VerifyIcon type="gold" />
      </p>
      <p className="flex items-center gap-1.5 text-2xl font-bold">
        Sera UI <VerifyIcon type="premium" />
      </p>
    </div>
  );
}
