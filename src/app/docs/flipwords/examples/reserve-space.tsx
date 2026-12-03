import { FlipWords } from "../flipwords";

export default function ReserveSpaceExample() {
  return (
    <div className="flex w-full justify-center p-8 text-2xl font-semibold md:text-4xl">
      <p>
        Ship your{" "}
        <FlipWords
          reserveSpace
          words={["app", "landing page", "dashboard", "store"]}
          className="text-primary"
        />{" "}
        today.
      </p>
    </div>
  );
}
