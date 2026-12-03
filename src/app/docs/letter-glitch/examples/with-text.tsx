import { LetterGlitch } from "../letter-glitch";

export default function WithTextExample() {
  return (
    <div className="h-[320px] w-full">
      <LetterGlitch
        colors={["#32a852", "#4287f5", "#d942f5"]}
        centerVignette
        outerVignette
      >
        <p className="text-6xl font-bold text-white drop-shadow-2xl">Sera UI</p>
      </LetterGlitch>
    </div>
  );
}
