import { Badge } from "../badge";

export default function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  );
}
