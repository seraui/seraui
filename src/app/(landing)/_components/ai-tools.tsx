import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/app/docs/button/button';
import { CopyCommand } from './copy-command';
import { Section, SectionHeader } from './section';

const tools = [
  {
    title: 'MCP server',
    text: 'Claude Code, Cursor, VS Code, Codex and OpenCode can search the registry and install components for you.',
    href: '/docs/ai#mcp-server',
  },
  {
    title: 'Docs as Markdown',
    text: 'Copy any page as Markdown, or point your assistant to llms.txt.',
    href: '/docs/ai#docs-as-markdown',
  },
  {
    title: 'Open in v0',
    text: 'Change a component in the browser before you install it.',
    href: '/docs/ai#open-in-v0',
  },
];

export const AiTools = () => (
  <Section id="ai">
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="min-w-0">
        <SectionHeader
          id="ai"
          title="Let your AI assistant install it"
          description="Add Sera UI to your components.json and connect the shadcn MCP server. Then ask for what you need in plain words."
          className="mb-6 sm:mb-6"
        />
        <CopyCommand command="npx shadcn@latest mcp init --client claude" />
        <Button asChild variant="outline" className="mt-6">
          <Link href="/docs/ai">
            Set up your assistant
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>

      <ul role="list" className="divide-y border-y">
        {tools.map((tool) => (
          <li key={tool.title}>
            <Link
              href={tool.href}
              className="group flex items-center justify-between gap-6 rounded-md py-5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>
                <span className="block font-medium">{tool.title}</span>
                <span className="mt-1 block text-pretty text-muted-foreground">
                  {tool.text}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none [@media(hover:hover)]:group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
