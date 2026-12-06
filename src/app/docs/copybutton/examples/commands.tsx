import { CommandTabs } from "../command-tabs";

export default function CommandsExample() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <CommandTabs
        defaultValue="pnpm"
        commands={{
          npm: "npm create vite@latest",
          yarn: "yarn create vite",
          pnpm: "pnpm create vite",
          bun: "bun create vite",
          deno: "deno run -A npm:create-vite",
        }}
      />
    </div>
  );
}
