# Use with AI

There are three ways to use Sera UI with an AI assistant:

- **[MCP server](#mcp-server):** your coding assistant finds and installs components for you.
- **[Docs as Markdown](#docs-as-markdown):** ask questions about the docs or a component.
- **[Open in v0](#open-in-v0):** change a component in the browser before you install it.

---

## MCP server

The shadcn MCP server lets your assistant search the Sera UI registry, read a component's code and install it. It works with any project that already has a `components.json`. If yours does not, run `npx shadcn@latest init` first.

### 1. Add the registry

The MCP server only searches registries listed in your `components.json`. Add `@seraui` with one command:

```bash
npx shadcn@latest registry add @seraui
```

It adds this entry, which you can also write by hand:

```json
{
  "registries": {
    "@seraui": "https://seraui.com/registry/{name}.json"
  }
}
```

If you have already installed a component with `npx shadcn@latest add @seraui/hero`, the CLI added the entry for you.

### 2. Connect your assistant

    Claude Code
    Cursor
    VS Code
    Codex
    OpenCode

    ```bash
npx shadcn@latest mcp init --client claude
```

Restart Claude Code. Run `/mcp` to check that the `shadcn` server is connected.

    ```bash
npx shadcn@latest mcp init --client cursor
```

Open **Cursor Settings** and turn on the `shadcn` MCP server.

    ```bash
npx shadcn@latest mcp init --client vscode
```

Open `.vscode/mcp.json` and click **Start** next to the `shadcn` server.

Add this to `~/.codex/config.toml`, then restart Codex:

```toml
[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]
```

    ```bash
npx shadcn@latest mcp init --client opencode
```

Restart OpenCode.

### 3. Ask for what you need

Name the registry in your prompt so the assistant knows where to look:

- "Show me the text effects in the @seraui registry."
- "Add the @seraui pricing section to my landing page and use my own plans."
- "Build a landing page with the hero, FAQ and footer from @seraui."

---

## Docs as Markdown

Assistants read plain Markdown better than a web page. Every page here has a Markdown version.

- **One page:** use the **Copy Page** button next to a component's title. It copies a prompt with a link to that page. Its menu can also open the page in ChatGPT or Claude.
- **Everything:** give your assistant [`llms.txt`](https://seraui.com/llms.txt). It lists every component with a short description and a link.

---

## Open in v0

On a component page, open the menu next to **Copy Page** and choose **Open in v0**. You can then change the component by prompting, and copy the result back.

v0 does not load the theme colors or animation CSS that some components add when you install them. If a component looks plain or does not move there, install it with the CLI to see it as intended.

---

**Component Path:** `ai/page.mdx`

**Web Version:** Visit the interactive version at the corresponding URL on the Sera UI documentation site for live previews and interactive examples.
