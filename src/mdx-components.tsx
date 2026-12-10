import type { MDXComponents } from 'mdx/types';
import { createSlug } from './lib/utils';
import { CodeBlock } from './components/ui/code-block';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './components/site/tabs';
import { Cli } from './components/site/cli';
import { AIButton } from './components/site/ai-button';
import {
  PackageManagerTabs as PMTabs,
  PMTabContent,
  NPMTabContent,
  PNPMTabContent,
  YarnTabContent,
  BunTabContent,
} from './components/site/package-manager-tabs';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,

h1: ({ children, ...props }: React.ComponentProps<'h1'>) => {
  const id = createSlug(
    typeof children === "string" ? children : ""
  );

  return (
    <h1
      id={id}
      className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4 mt-0 scroll-mt-24"
      {...props}
    >
      React {children} 
    </h1>
  );
},

    h2: ({ children, ...props }: React.ComponentProps<'h2'>) => {
      const id = createSlug(children?.toString() || '');
      return (
        <h2
          id={id}
          className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3 mt-12 scroll-mt-24"
          {...props}
        >
          {children}
        </h2>
      );
    },

    h3: ({ children, ...props }: React.ComponentProps<'h3'>) => {
      const id = createSlug(children?.toString() || '');
      return (
        <h3 id={id} className="text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-2 mt-8 scroll-mt-24" {...props}>
          {children}
        </h3>
      );
    },

    h4: ({ children, ...props }: React.ComponentProps<'h4'>) => {
      const id = createSlug(children?.toString() || '');
      return (
        <h4 id={id} className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-2 mt-6 scroll-mt-24" {...props}>
          {children}
        </h4>
      );
    },

    p: ({ children, ...props }: React.ComponentProps<'p'>) => {
      return (
        <p className="mb-4 text-[15px] leading-7 text-zinc-600 dark:text-zinc-400" {...props}>
          {children}
        </p>
      );
    },

    ul: ({ children, ...props }: React.ComponentProps<'ul'>) => {
      return (
        <ul className="list-disc mb-5 pl-5 space-y-1.5 marker:text-zinc-400" {...props}>
          {children}
        </ul>
      );
    },

    ol: ({ children, ...props }: React.ComponentProps<'ol'>) => {
      return (
        <ol className="list-decimal mb-5 pl-5 space-y-1.5 marker:text-zinc-400" {...props}>
          {children}
        </ol>
      );
    },

    li: ({ children, ...props }: React.ComponentProps<'li'>) => {
      return (
        <li className="text-[15px] leading-7 text-zinc-600 dark:text-zinc-400" {...props}>
          {children}
        </li>
      );
    },

    blockquote: ({ children, ...props }: React.ComponentProps<'blockquote'>) => {
      return (
        <blockquote
          className="border-l-2 border-zinc-300 dark:border-zinc-700 pl-4 my-6 text-zinc-600 dark:text-zinc-400"
          {...props}
        >
          {children}
        </blockquote>
      );
    },

    code: ({ children, className, ...props }: React.ComponentProps<'code'>) => {
      // If this code element has a language class, it's part of a pre block
      // and will be handled by our CodeBlock component, so return as-is
      if (className?.includes('language-')) {
        return (
          <code className={className} {...props}>
            {children}
          </code>
        );
      }

      // Otherwise, it's inline code, so style it appropriately
      return (
        <code
          className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-[13px] font-mono text-zinc-800 dark:text-zinc-200 before:content-none after:content-none"
          {...props}
        >
          {children}
        </code>
      );
    },

    pre: ({ children, className, id, style }: React.ComponentProps<'pre'>) => {
      // Only pass safe props that are compatible with div elements
      return (
        <CodeBlock className={className} id={id} style={style}>
          {children}
        </CodeBlock>
      );
    },

    table: ({ children, ...props }: React.ComponentProps<'table'>) => {
      return (
        <div className="my-6 w-full overflow-x-auto rounded-lg border border-zinc-300 dark:border-zinc-700">
          <table
            className="w-full border-collapse text-left"
            {...props}
          >
            {children}
          </table>
        </div>
      );
    },

    thead: ({ children, ...props }: React.ComponentProps<'thead'>) => {
      return (
        <thead
          className="bg-zinc-100 dark:bg-zinc-900"
          {...props}
        >
          {children}
        </thead>
      );
    },

    tbody: ({ children, ...props }: React.ComponentProps<'tbody'>) => {
      return (
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800" {...props}>
          {children}
        </tbody>
      );
    },

    tr: ({ children, ...props }: React.ComponentProps<'tr'>) => {
      return (
        <tr
          className="m-0 border-0"
          {...props}
        >
          {children}
        </tr>
      );
    },

    th: ({ children, ...props }: React.ComponentProps<'th'>) => {
      return (
        <th
          className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-600 dark:text-zinc-300 border-b border-r border-zinc-300 dark:border-zinc-700 last:border-r-0"
          {...props}
        >
          {children}
        </th>
      );
    },

    td: ({ children, ...props }: React.ComponentProps<'td'>) => {
      return (
        <td className="px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-300 align-top border-r border-zinc-200 dark:border-zinc-800 last:border-r-0" {...props}>
          {children}
        </td>
      );
    },

    a: ({ children, href, ...props }: React.ComponentProps<'a'>) => {
      return (
        <a
          href={href}
          className="text-blue-600 dark:text-blue-400 underline decoration-blue-600/30 underline-offset-2 hover:decoration-current"
          {...props}
        >
          {children}
        </a>
      );
    },

    strong: ({ children, ...props }: React.ComponentProps<'strong'>) => {
      return (
        <strong className="font-semibold text-zinc-900 dark:text-zinc-100" {...props}>
          {children}
        </strong>
      );
    },

    em: ({ children, ...props }: React.ComponentProps<'em'>) => {
      return (
        <em className="italic" {...props}>
          {children}
        </em>
      );
    },

    hr: ({ ...props }: React.ComponentProps<'hr'>) => {
      return <hr className="my-10 border-zinc-200 dark:border-zinc-800" {...props} />;
    },

    // Strikethrough text (GitHub Flavored Markdown)
    del: ({ children, ...props }: React.ComponentProps<'del'>) => {
      return (
        <del className="line-through opacity-70" {...props}>
          {children}
        </del>
      );
    },

    // Task list checkboxes
    input: ({ type, checked, disabled, ...props }: React.ComponentProps<'input'>) => {
      if (type === 'checkbox') {
        return (
          <input
            type="checkbox"
            checked={checked}
            disabled={disabled}
            className="mr-2 accent-blue-600"
            {...props}
          />
        );
      }
      return <input type={type} {...props} />;
    },

    // Keyboard keys
    kbd: ({ children, ...props }: React.ComponentProps<'kbd'>) => {
      return (
        <kbd
          className="inline-flex items-center rounded border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-xs font-mono"
          {...props}
        >
          {children}
        </kbd>
      );
    },

    // Highlighted text
    mark: ({ children, ...props }: React.ComponentProps<'mark'>) => {
      return (
        <mark className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded" {...props}>
          {children}
        </mark>
      );
    },

    // Subscript and superscript
    sub: ({ children, ...props }: React.ComponentProps<'sub'>) => {
      return (
        <sub className="text-xs" {...props}>
          {children}
        </sub>
      );
    },

    sup: ({ children, ...props }: React.ComponentProps<'sup'>) => {
      return (
        <sup className="text-xs" {...props}>
          {children}
        </sup>
      );
    },

    // Custom components
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
    Cli,
    AI: AIButton,
    PMTabs,
    PMTabContent,
    NPMTabContent,
    PNPMTabContent,
    YarnTabContent,
    BunTabContent,
  };
}
