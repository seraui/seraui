import fs from "fs";
import path from "path";
import { navigation } from "../constants/navigation";

const docsPath = path.join(__dirname, "../app/docs");

/** Sidebar label of a component, e.g. "threed-card" -> "3D Card". */
export function getComponentTitle(name: string): string | undefined {
  return navigation
    .flatMap((group) => group.children)
    .find((child) => child.href === `/docs/${name}`)?.label;
}

/** First `description` in the page's metadata, without the closing "Install it with the shadcn CLI." */
export function getPageDescription(name: string): string | undefined {
  const pagePath = path.join(docsPath, name, "page.mdx");
  if (!fs.existsSync(pagePath)) return undefined;

  const match = fs
    .readFileSync(pagePath, "utf-8")
    .match(/\bdescription:\s*(["'`])((?:\\.|(?!\1)[\s\S])*)\1/);

  return match?.[2]
    .replace(/\\(["'`])/g, "$1")
    .replace(/\s+/g, " ")
    .replace(/\s*Install it with the shadcn CLI\.?\s*$/, "")
    .trim();
}
