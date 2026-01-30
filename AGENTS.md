# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

Clair Obscur is an AI-powered companion app for the game "Clair Obscur: Expedition 33". It helps gamers by analyzing in-game screenshots and providing strategic suggestions.

**MVP Focus**: Picto planning - users photograph their TV/monitor showing the Pictos screen, and the app suggests optimal Picto allocation to characters.

## Architecture

```
apps/
  mobile/    # React Native (iOS) - camera, photo capture, markdown rendering
  api/       # Hono on Cloudflare Workers - image analysis, web search, AI processing
packages/    # Shared code (types, utilities)
```

### Data Flow (MVP)

```
User takes photo → Mobile app → Cloudflare Worker → Vision model (AI SDK)
                                                  → Web search (Tavily/Brave)
                                                  → Returns markdown
                                    Mobile app ← Renders markdown (text + tables)
```

## Tech Stack

- **Mobile**: React Native (iOS only for MVP)
- **Backend**: Hono on Cloudflare Workers
- **AI**: Vercel AI SDK with vision model (user-configured, do NOT hardcode or suggest models)
- **Search**: Tavily or Brave Search API for game information
- **Output**: Markdown format

## MVP Constraints

- No authentication (anonymous usage)
- No history/persistence
- No rate limiting
- Single user testing
- Best-effort image recognition with error handling

## Important Guidelines

- **Never suggest or change AI models** - the user will configure models manually
- Game knowledge comes from web search APIs, not hardcoded data
- Handle vision model failures gracefully with user-friendly error messages

## Commands

Commands will be documented here once the apps are initialized.

### Mobile (`apps/mobile`)
```bash
# TODO: Add after React Native initialization
```

### API (`apps/api`)
```bash
# TODO: Add after Hono initialization
```
