import type { CSSProperties } from 'react';
import { INK, PALE_LILAC, ROSE } from '../hero/constants';

/** A touch darker than ROSE, so white text passes AA contrast. */
export const ROSE_FILL = `color-mix(in srgb, ${ROSE} 92%, black)`;

export type PosterArtKey = 'pricing' | 'markdown' | 'round';

export interface Poster {
  prompt: string;
  title: string;
  text: string;
  action: string;
  href: string;
  art: PosterArtKey;
  colors: CSSProperties;
}

export const posters: Poster[] = [
  {
    prompt: 'Add the @seraui pricing section to my landing page.',
    title: 'It installs components',
    text: 'Claude Code, Cursor, VS Code, Codex and OpenCode can find a component and add it to your project.',
    action: 'Set up the MCP server',
    href: '/docs/ai#mcp-server',
    art: 'pricing',
    colors: { background: INK, color: '#fff' },
  },
  {
    prompt: 'Which props does Dock take?',
    title: 'It reads the docs',
    text: 'Copy any page as Markdown, or share llms.txt, and it answers from the real docs.',
    action: 'Share the docs',
    href: '/docs/ai#docs-as-markdown',
    art: 'markdown',
    colors: { background: PALE_LILAC, color: INK },
  },
  {
    prompt: 'Make it round.',
    title: 'It makes changes',
    text: 'Open a component in v0, describe the change, then copy the result into your project.',
    action: 'Open a component in v0',
    href: '/docs/ai#open-in-v0',
    art: 'round',
    colors: { background: ROSE_FILL, color: '#fff' },
  },
];
