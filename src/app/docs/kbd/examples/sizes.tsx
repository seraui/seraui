import { Kbd } from "../kbd";

export default function SizesExample() {
  return (
    <div className="flex items-center justify-center gap-4 p-8">
      <Kbd size="sm">Esc</Kbd>
      <Kbd size="md">Esc</Kbd>
      <Kbd size="lg">Esc</Kbd>
    </div>
  );
}
