export type RegistryType =
  | "registry:block"
  | "registry:component"
  | "registry:lib"
  | "registry:hook"
  | "registry:ui"
  | "registry:page"
  | "registry:file"
  | "registry:style"
  | "registry:theme";

export interface RegistryFile {
  path: string;
  content: string;
  type: RegistryType;
}

export interface CssVars {
  theme?: Record<string, string>;
  light: Record<string, string>;
  dark: Record<string, string>;
}

// Nested CSS rules for the registry "css" field, e.g. { "@utility shimmer": { ... } }
export type RegistryCss = { [key: string]: string | RegistryCss };

export interface RegistryItemSchema {
  $schema: string;
  name: string;
  title: string;
  description: string;
  author: string;
  type: RegistryType;
  registryDependencies?: string[];
  dependencies?: string[];
  devDependencies?: string[];
  cssVars?: CssVars;
  css?: RegistryCss;
  files: RegistryFile[];
}
