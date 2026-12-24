import fs from "fs";
import path from "path";
import { components } from "./components";
import { CssVars, RegistryCss, RegistryFile, RegistryItemSchema, RegistryType } from "./types";

// Optional per-component metadata: src/app/docs/<name>/registry.meta.json
type RegistryMeta = {
  dependencies?: string[];
  devDependencies?: string[];
  registryDependencies?: string[];
  cssVars?: CssVars;
  css?: RegistryCss;
};

function readMeta(componentPath: string): RegistryMeta {
  try {
    const dir = path.resolve(__dirname, componentPath);
    const metaPath = path.join(fs.statSync(dir).isDirectory() ? dir : path.dirname(dir), "registry.meta.json");
    return fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf-8")) : {};
  } catch {
    return {};
  }
}

const registryPath = path.join(__dirname, "../../public/registry");

if (!fs.existsSync(registryPath)) {
  fs.mkdirSync(registryPath);
}

// Entries for registry.json, the index the shadcn directory and MCP server read
const indexItems: Array<
  Omit<RegistryItemSchema, "$schema" | "files"> & {
    files: Array<Omit<RegistryFile, "content">>;
  }
> = [];

console.log(`Building component registry...`);
for (const component of components) {
  const files: Array<{
    path: string;
    content: string;
    type: RegistryType;
  }> = [];

  try {
    // Resolve the path relative to the scripts directory
    const resolvedPath = path.resolve(__dirname, component.path);
    // Check if the path is a directory or a file
    const stats = fs.statSync(resolvedPath);

    if (stats.isDirectory()) {
      // Handle directory-based components
      const componentDir = resolvedPath;
      const dirContents = fs.readdirSync(componentDir);

      // Find the main component file (usually matches the component name)
      // Prefer the exact component file over a "-view" demo file.
      const mainComponentFile = [
        `${component.name}.tsx`,
        `${component.name}-view.tsx`,
        `${component.name.split('-')[0]}.tsx`,
      ].find(name => dirContents.includes(name));

      if (mainComponentFile) {
        const mainContent = fs.readFileSync(path.join(componentDir, mainComponentFile), "utf-8");
        files.push({
          path: `${component.name}.tsx`,
          content: mainContent,
          type: "registry:ui" as RegistryType,
        });
      } else {
        // If no main file found, use the first .tsx file
        const tsxFiles = dirContents.filter(file => file.endsWith('.tsx'));
        if (tsxFiles.length > 0) {
          const firstTsxContent = fs.readFileSync(path.join(componentDir, tsxFiles[0]), "utf-8");
          files.push({
            path: `${component.name}.tsx`,
            content: firstTsxContent,
            type: "registry:ui" as RegistryType,
          });
        }
      }

      // Add other .ts/.tsx files as additional files. "-view" files are docs demos and don't ship.
      const otherSourceFiles = dirContents.filter(file =>
        /\.tsx?$/.test(file) &&
        file !== mainComponentFile &&
        !/-view(-[\w-]+)?\.tsx$/.test(file)
      );

      for (const file of otherSourceFiles) {
        try {
          const fileContent = fs.readFileSync(path.join(componentDir, file), "utf-8");
          files.push({
            path: file,
            content: fileContent,
            type: "registry:ui" as RegistryType,
          });
        } catch (error) {
          console.warn(`Warning: Could not read file ${file} in ${component.name}:`, error);
        }
      }

    } else {
      // Handle single file components
      const content = fs.readFileSync(resolvedPath, "utf-8");
      files.push({
        path: `${component.name}.tsx`,
        content,
        type: "registry:ui" as RegistryType,
      });
    }
  } catch (error) {
    console.error(`Error processing component ${component.name}:`, error);
    continue;
  }

  // Add any additional files specified in the component definition
  if (component.files && component.files.length > 0) {
    for (const file of component.files) {
      try {
        const fileContent = fs.readFileSync(file.path, "utf-8");

        files.push({
          path: file.name,
          content: fileContent,
          type: file.type ?? ("registry:ui" as RegistryType),
        });
      } catch (error) {
        console.error(
          `Error Reading dependency file ${file.path} for component ${component.name}`,
          error
        );
      }
    }
  }

  // Skip if no files were found
  if (files.length === 0) {
    console.warn(`Warning: No files found for component ${component.name}, skipping...`);
    continue;
  }

  const meta = readMeta(component.path);

  const componentSchema = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: component.name,
    title: component.title,
    description: component.description,
    author: component.author ?? "Reche Soares",
    type: "registry:ui",
    dependencies: meta.dependencies ?? component.dependencies ?? [],
    devDependencies: meta.devDependencies ?? component.devDependencies ?? [],
    registryDependencies: meta.registryDependencies ?? component.registryDependencies ?? [],
    cssVars: meta.cssVars ?? component.cssVars ?? {
      dark: {},
      light: {},
    },
    ...(meta.css ? { css: meta.css } : {}),
    files,
  } satisfies RegistryItemSchema;

  fs.writeFileSync(
    path.join(registryPath, `${component.name}.json`),
    JSON.stringify(componentSchema, null, 2)
  );

  // The index must not include file contents
  const { name, title, description, author, type, dependencies, devDependencies, registryDependencies } =
    componentSchema;
  indexItems.push({
    name,
    title,
    description,
    author,
    type,
    dependencies,
    devDependencies,
    registryDependencies,
    files: files.map(({ path, type }) => ({ path, type })),
  });

  console.log(`✅ Built registry for component: ${component.name}`);
}

fs.writeFileSync(
  path.join(registryPath, "registry.json"),
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "seraui",
      homepage: "https://seraui.com",
      items: indexItems,
    },
    null,
    2
  )
);
console.log(`✅ Built registry index with ${indexItems.length} items`);

console.log("🎉 Component Registry built successfully!");
