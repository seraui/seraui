import { LightCurtainText } from "../light-curtain-text";

export default function ColorsExample() {
  return (
    <div className="flex w-full flex-col items-center gap-8 px-6 py-14 text-5xl font-semibold tracking-tighter text-foreground md:text-7xl">
      <LightCurtainText colors={["#10b981", "#06b6d4"]}>Emerald</LightCurtainText>
      <LightCurtainText colors={["#f97316", "#e11d48"]} speed={1.5}>
        Ember
      </LightCurtainText>
    </div>
  );
}
