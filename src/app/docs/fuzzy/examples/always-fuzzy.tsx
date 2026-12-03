import { FuzzyText } from "../fuzzy";

export default function AlwaysFuzzyExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <FuzzyText
        text="404"
        fontSize={140}
        baseIntensity={14}
        interactive={false}
        className="text-destructive"
      />
    </div>
  );
}
