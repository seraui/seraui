import { LightCurtainText } from "../light-curtain-text";

export default function ShapeExample() {
  return (
    <div className="flex w-full flex-col items-center gap-8 px-6 py-14 text-5xl font-semibold tracking-tighter text-foreground md:text-7xl">
      <LightCurtainText rays={0}>No rays</LightCurtainText>
      <LightCurtainText slat={0.09} rays={1.4}>
        Wide slats
      </LightCurtainText>
    </div>
  );
}
