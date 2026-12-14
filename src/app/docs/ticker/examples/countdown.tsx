import { NumberTicker } from "../ticker";

export default function CountdownExample() {
  return (
    <div className="flex w-full justify-center p-8">
      <NumberTicker
        from={100}
        value={0}
        duration={3000}
        suffix="%"
        className="text-6xl font-bold text-primary md:text-8xl"
      />
    </div>
  );
}
