import { FlipWords } from "../flipwords";

// The same sentence twice: the width follows the word (default) or stays at the longest word.
export default function ReserveSpaceExample() {
  const words = ["app", "landing page", "dashboard", "store"];
  return (
    <div className="flex w-full flex-col items-center gap-8 p-8 text-2xl font-semibold md:text-4xl">
      <div className="text-center">
        <p className="mb-2 text-sm font-normal text-muted-foreground">Follows the word (default)</p>
        <p>
          Ship your <FlipWords words={words} className="text-primary" /> today.
        </p>
      </div>
      <div className="text-center">
        <p className="mb-2 text-sm font-normal text-muted-foreground">reserveSpace</p>
        <p>
          Ship your <FlipWords reserveSpace words={words} className="text-primary" /> today.
        </p>
      </div>
    </div>
  );
}
