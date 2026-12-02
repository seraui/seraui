import { Divider } from "../divider";

export default function Variants() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-6 p-4">
      <Divider />
      <Divider variant="dashed" />
      <Divider variant="dotted" thickness={2} />
      <Divider variant="gradient" />
      <Divider variant="gradient" thickness={2} color="var(--primary)">
        Primary
      </Divider>
      <Divider variant="solid" thickness={3} color="oklch(0.65 0.2 25)" align="end">
        Thick red
      </Divider>
    </div>
  );
}
