import { FuzzyText } from "../fuzzy";

export default function ThemeColorExample() {
  return (
    <div className="flex w-full flex-col items-center gap-6 p-6">
      <FuzzyText text="SERA UI" fontSize={80} />
      <FuzzyText text="Custom color" fontSize={56} color="#f59e0b" baseIntensity={2} hoverIntensity={12} />
    </div>
  );
}
