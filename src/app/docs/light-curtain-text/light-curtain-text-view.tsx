import { LightCurtainText } from "./light-curtain-text";

export default function LightCurtainTextView() {
  return (
    <div className="flex w-full items-center justify-center px-6 py-16">
      <h2 className="text-center text-6xl font-semibold leading-none tracking-tighter text-foreground md:text-8xl">
        <LightCurtainText>{"Northern\nlights"}</LightCurtainText>
      </h2>
    </div>
  );
}
