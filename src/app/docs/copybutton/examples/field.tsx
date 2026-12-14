import { CopyField } from "../copybutton";

export default function FieldExample() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-3">
      <CopyField prefix="$" value="npx shadcn@latest add button" />
      <CopyField value="https://seraui.com/docs/copybutton" />
      <CopyField value="sk_live_51Hx0aExampleKeyOnly" />
    </div>
  );
}
