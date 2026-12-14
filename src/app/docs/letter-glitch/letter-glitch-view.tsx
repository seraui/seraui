import { LetterGlitch } from "./letter-glitch";

export default function LetterGlitchView() {
  return (
    <div className="h-[400px] w-full">
      <LetterGlitch
        colors={["#32a852", "#4287f5", "#d942f5", "#f54242", "#f5e342", "#42f5f5", "#f5a142"]}
        speed={50}
      />
    </div>
  );
}
