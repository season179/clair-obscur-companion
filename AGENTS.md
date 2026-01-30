# AGENTS.md

This file provides guidance to AI coding agents working with this repository.

For setup instructions and commands, see [README.md](./README.md).
For product requirements and API contract, see [docs/picto-planner-prd.md](./docs/picto-planner-prd.md).

## Project Overview

**Clair Obscur** is an AI-powered companion app for "Clair Obscur: Expedition 33". Users photograph their TV/monitor showing the Pictos screen, and the app suggests optimal Picto allocation to characters.

## Architecture

```
apps/
  mobile/    # React Native (Expo) - camera, photo picker, SSE client, markdown rendering
  api/       # Hono on Cloudflare Workers - vision analysis, web search, AI generation
packages/
  shared/    # Shared TypeScript types (@clair-obscur/shared)
```

### Data Flow

```
User takes photo → Mobile app → POST /v1/picto-analyses → Vision model (AI SDK)
                                         │                → Web search (Tavily)
                                         │                → Generate markdown
                                         └── SSE stream ← Progress events + final markdown
```

## Tech Stack

- **Mobile**: React Native, Expo SDK 54, Expo Router, TypeScript
- **Backend**: Hono, Cloudflare Workers, Vercel AI SDK v6
- **Search**: Tavily API (`@tavily/core`)
- **Package Manager**: Bun with workspaces

## Guidelines for AI Agents

### Do

- Reference [README.md](./README.md) for commands and environment setup
- Use the shared types from `@clair-obscur/shared` for API contracts
- Handle vision model failures gracefully with user-friendly error messages
- Keep the SSE event names consistent: `progress`, `complete`, `error`

### Do Not

- **Never suggest or change AI models** - the user configures models manually via `wrangler.toml`
- Never hardcode game knowledge - all game info comes from Tavily search
- Never duplicate information already in README.md
