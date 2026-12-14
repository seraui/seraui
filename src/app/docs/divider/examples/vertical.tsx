import { Divider } from "../divider";

export default function Vertical() {
  return (
    <div className="flex flex-col items-center gap-8 p-4 sm:flex-row sm:justify-center">
      <nav className="flex h-6 items-center gap-4 text-sm text-foreground">
        <a href="#" className="hover:underline">Home</a>
        <Divider orientation="vertical" />
        <a href="#" className="hover:underline">About</a>
        <Divider orientation="vertical" />
        <a href="#" className="hover:underline">Contact</a>
      </nav>

      <div className="flex h-40 items-stretch gap-6">
        <div className="self-center text-sm text-muted-foreground">Basic</div>
        <Divider orientation="vertical" variant="dashed">or</Divider>
        <div className="self-center text-sm text-muted-foreground">Pro</div>
      </div>
    </div>
  );
}
