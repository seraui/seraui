import { AuroraText } from "./aurora";

export default function AuroraView() {
  return (
    <div className="flex w-full items-center justify-center p-8">
      <p className="text-center text-4xl font-bold text-foreground md:text-6xl">
        Create{" "}
        <AuroraText colors={["#38BDF8", "#3B82F6", "#EC4899"]}>beautiful</AuroraText>{" "}
        things
      </p>
    </div>
  );
}
