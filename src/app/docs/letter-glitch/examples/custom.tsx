import { LetterGlitch } from "../letter-glitch";

export default function CustomExample() {
  return (
    <div className="h-[280px] w-full">
      <LetterGlitch
        colors={["#1f2937", "#f97316", "#fbbf24"]}
        characters="01"
        fontSize={20}
        speed={80}
        smooth={false}
        background="#0b0b0f"
      />
    </div>
  );
}
