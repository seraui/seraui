import { Badge } from "../badge";
import { ArrowRightIcon, CheckCircleIcon, CheckIcon, InfoIcon, StarIcon } from "./icons";

export default function BadgeIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Badge leadingIcon={<CheckIcon />}>Verified</Badge>
      <Badge variant="secondary" trailingIcon={<ArrowRightIcon />}>
        Learn more
      </Badge>
      <Badge variant="success" leadingIcon={<CheckCircleIcon />}>
        Active
      </Badge>
      <Badge variant="warning" leadingIcon={<InfoIcon />}>
        Pending
      </Badge>
      <Badge variant="outline" leadingIcon={<StarIcon />} trailingIcon={<ArrowRightIcon />}>
        Featured
      </Badge>
    </div>
  );
}
