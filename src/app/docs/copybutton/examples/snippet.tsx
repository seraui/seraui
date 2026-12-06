import { CopyButton } from "../copybutton";

const code = `import { CopyButton } from "@/components/ui/copybutton";

export function Example() {
  return <CopyButton text="Hello" />;
}`;

export default function SnippetExample() {
  return (
    <div className="group relative mx-auto w-full max-w-lg overflow-hidden rounded-xl border border-border bg-muted/40">
      <div className="flex items-center justify-between border-b border-border px-4 py-1.5 text-xs text-muted-foreground">
        <span>example.tsx</span>
        <CopyButton text={code} size="sm" label="Copy" variant="ghost" />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}
