/**
 * Generates public/llms.txt from the sidebar navigation and each docs page's description,
 * so the file always lists the pages that exist.
 */
import fs from "fs";
import path from "path";
import { navigation } from "../constants/navigation";
import { getInstallSource } from "../lib/component-reference";
import { getPageDescription } from "./docs-metadata";

const SITE = "https://seraui.com";
const outputPath = path.join(__dirname, "../../public/llms.txt");

const link = (label: string, href: string) => {
  const description = getPageDescription(href.replace(/^\/docs\/?/, ""));
  return `- [${label}](${SITE}${href})${description ? `: ${description}` : ""}`;
};

const [gettingStarted, ...componentGroups] = navigation;

const content = `# Sera UI

> Sera UI is an open-source, shadcn-compatible registry of animated React components, text effects, backgrounds and landing page sections. The shadcn CLI copies the source into your project, where most components follow your own theme. Built with TypeScript and Tailwind CSS v4. MIT licensed.

## Overview

${gettingStarted.children.map((child) => link(child.label, child.href)).join("\n")}

## Install a component

Sera UI needs React, Tailwind CSS v4 and the \`cn\` helper that \`npx shadcn@latest init\` creates. Then add any component by name. The name is the last part of its docs URL:

\`\`\`bash
npx shadcn@latest add "${getInstallSource("<name>")}"
\`\`\`

## Components

${componentGroups
  .map(
    (group) =>
      `### ${group.label}\n\n${group.children
        .map((child) => link(child.label, child.href))
        .join("\n")}`
  )
  .join("\n\n")}

## Registry

- [registry.json](${SITE}/registry/registry.json): Index of every component, in the shadcn registry format.
- Component source: \`${SITE}/registry/<name>.json\` holds the full source code and dependencies of one component.
- Component docs as Markdown: \`${SITE}/docs-md/<name>.md\`

## Other resources

- [GitHub](https://github.com/seraui/seraui): Source code and issues.
- [License](https://github.com/seraui/seraui/blob/main/LICENSE): MIT.
- [shadcn/ui](https://ui.shadcn.com/llms.txt): Documentation for the CLI, theming and base components that Sera UI builds on.
`;

fs.writeFileSync(outputPath, content);
console.log("✅ Built public/llms.txt");
