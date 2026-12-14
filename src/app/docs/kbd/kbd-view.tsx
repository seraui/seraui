import { Kbd, KbdGroup } from "./kbd";

export default function KbdView() {
  return (
    <div className="flex w-full flex-col items-center gap-5 p-8 text-sm text-muted-foreground">
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
      <p>
        Press <Kbd>Esc</Kbd> to close, or <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup> to search.
      </p>
    </div>
  );
}
