import { CopyButton } from "../copybutton";

export default function VariantsExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="flex items-center gap-2">
        <CopyButton text="npm install sera-ui" size="sm" />
        <CopyButton text="npm install sera-ui" />
        <CopyButton text="npm install sera-ui" size="lg" />
      </div>
      <div className="flex items-center gap-2">
        <CopyButton text="npm install sera-ui" variant="outline" />
        <CopyButton text="npm install sera-ui" variant="solid" />
      </div>
      <div className="flex items-center gap-2">
        <CopyButton text="https://seraui.com" variant="outline" label="Copy link" />
        <CopyButton text="https://seraui.com" variant="solid" label="Copy" copiedLabel="Done" />
      </div>
    </div>
  );
}
