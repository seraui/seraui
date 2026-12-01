import { PasswordInput } from "../password";

export default function PasswordSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <PasswordInput size="sm" aria-label="Small password" placeholder="Small" />
      <PasswordInput aria-label="Default password" placeholder="Default" />
      <PasswordInput size="lg" aria-label="Large password" placeholder="Large" />
    </div>
  );
}
