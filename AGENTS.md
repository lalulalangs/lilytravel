<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Subagents (`.agents/agents/`)

Before starting specialized tasks in this repository, check `.agents/agents/` for local agent definitions (`*.md`). When a matching agent file exists, read its instructions and delegate/invoke it using `invoke_subagent` (or `define_subagent` first if not yet registered) instead of handling specialized work ad hoc.

Registered local agents:
- `seo-specialist` (`.agents/agents/marketing-seo-specialist.md`): Technical SEO, content optimization, structured data, and organic search strategy. Invoke with `TypeName: "seo-specialist"` on SEO tasks.
