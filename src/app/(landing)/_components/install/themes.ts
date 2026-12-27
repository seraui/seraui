export type Theme = {
  name: string;
  light: string;
  /** A lighter tone for dark mode, as a real shadcn theme has. */
  dark: string;
  /** Dark-mode fill that white icons stay readable on. Defaults to `light`. */
  darkFill?: string;
};

export const themes: Theme[] = [
  { name: 'Blue', light: '#2563eb', dark: '#60a5fa' },
  { name: 'Ink', light: '#18181b', dark: '#fafafa', darkFill: '#52525b' },
  { name: 'Rose', light: '#e11d48', dark: '#fb7185' },
  { name: 'Green', light: '#15803d', dark: '#4ade80' },
  { name: 'Orange', light: '#c2410c', dark: '#fb923c' },
];
