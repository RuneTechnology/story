# Story

A S-oftware fac-TORY (story)

## Development

This repository uses Bun workspaces and Turborepo. The applications live under
`src/`:

- `src/client` TypeScript Foldkit browser application
- `src/server` TypeScript Hono API using Effect

Install dependencies with `bun install`, then run both applications with:

```sh
bun run dev
```

The client is served by Vite, and the API listens on port 3000 by default
(`PORT` can override it). You can also run either workspace independently:

```sh
bun run --filter @story/client dev
bun run --filter @story/server dev
```

Run the workspace checks and production builds with:

```sh
bun run check
bun run build
```

# Zen

- Simple, but not any simpler
- Compose instead of embedding
- Everything should be transparent and observable
- Contraints provide direction
- Speed are for machines, understanding are for humans
- Machines must aid human understanding
