import { Badge } from "./badge";

const icon = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export default function BadgeView() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge
        leadingIcon={
          <svg {...icon}>
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        }
      >
        Verified
      </Badge>
      <Badge variant="success" dot>
        Active
      </Badge>
      <Badge
        variant="warning"
        leadingIcon={
          <svg {...icon}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
        }
      >
        Pending
      </Badge>
      <Badge
        variant="destructive"
        leadingIcon={
          <svg {...icon}>
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
          </svg>
        }
      >
        Failed
      </Badge>
    </div>
  );
}
