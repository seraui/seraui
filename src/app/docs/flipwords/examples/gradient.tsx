import { FlipWords } from "../flipwords";

export default function GradientExample() {
  return (
    <div className="flex w-full justify-center p-8 text-3xl font-bold md:text-5xl">
      <p>
        Build{" "}
        <FlipWords
          effect="flip"
          reserveSpace
          words={["faster", "smarter", "bolder"]}
          duration={2000}
          className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent"
        />
      </p>
    </div>
  );
}
