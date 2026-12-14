import { Badge } from "../badge";
import { InboxIcon, StarIcon } from "./icons";

export default function BadgeCustom() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Badge variant="outline" className="border-primary text-primary">
        Outline primary
      </Badge>
      <Badge className="rounded-md bg-title text-background dark:bg-title">Square</Badge>
      <Badge
        leadingIcon={<StarIcon />}
        className="bg-linear-to-b from-brand-400 to-brand-500 text-white"
      >
        Gradient
      </Badge>
      <span className="relative inline-flex">
        <span
          role="img"
          aria-label="Inbox, 3 unread"
          className="flex size-10 items-center justify-center rounded-lg bg-muted text-title"
        >
          <InboxIcon />
        </span>
        <Badge
          variant="destructive"
          className="absolute -top-2 -right-2 min-w-5 justify-center bg-destructive px-1.5 text-destructive-foreground dark:bg-destructive"
        >
          3
        </Badge>
      </span>
    </div>
  );
}
