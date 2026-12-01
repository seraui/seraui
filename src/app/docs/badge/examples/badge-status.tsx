import { Badge } from "../badge";

export default function BadgeStatus() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Badge variant="success" dot="pulse">
        Live
      </Badge>
      <Badge variant="success" dot>
        Online
      </Badge>
      <Badge variant="warning" dot>
        Away
      </Badge>
      <Badge variant="destructive" dot>
        Offline
      </Badge>
      <Badge variant="secondary" dot>
        Draft
      </Badge>
      <Badge variant="outline" dot className="text-info">
        In review
      </Badge>
    </div>
  );
}
