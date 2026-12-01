import { PasswordInput } from "../password";

export default function PasswordStates() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="pw-error" className="text-sm font-medium text-title">Password</label>
        <PasswordInput id="pw-error" defaultValue="wrongpass" aria-invalid aria-describedby="pw-error-msg" />
        <p id="pw-error-msg" className="text-sm text-destructive">Incorrect password. Try again.</p>
      </div>
      <PasswordInput aria-label="Disabled password" placeholder="Disabled" disabled />
    </div>
  );
}
