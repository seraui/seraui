import { MaskedText } from "../masked-text";

export default function MaskedExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <MaskedText
        image="https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=2070&auto=format&fit=crop"
        className="text-6xl md:text-9xl"
      >
        Explore
      </MaskedText>
    </div>
  );
}
