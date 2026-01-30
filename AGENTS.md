# AGENTS.md

Guidance for AI coding agents working on this repository.

## Project Overview

**Clair Obscur** is an AI-powered companion app for "Clair Obscur: Expedition 33". Users photograph their TV/monitor showing the Pictos screen, and the app suggests optimal Picto allocation to characters based on detected Pictos and party composition.

## Architecture

```
apps/
  web/       # React + Vite web app (primary client)
  mobile/    # React Native (Expo) iOS app (alternative client)
  api/       # Hono on Cloudflare Workers (backend)
    skill/   # Game reference data for AI agent
packages/
  shared/    # Shared TypeScript types (@clair-obscur/shared)
```

### Data Flow

```
User captures image → Web/Mobile app → POST /v1/picto-analyses
                                              ↓
                                       Vision analysis (detect Pictos + party members)
                                              ↓
                                       ToolLoopAgent reads skill references
                                              ↓
                                       AI generates allocation recommendations
                                              ↓
                                       JSON response with markdown
```

### Agent Architecture

The API uses a **ToolLoopAgent** (Vercel AI SDK) that can call tools to access game knowledge:

```
ToolLoopAgent
    └── readSkillReference tool
            └── Game reference files (skill/)
                  ├── pictos-luminas.md  # Picto tier lists & allocations
                  ├── builds.md          # Character builds by act
                  ├── bosses.md          # Boss strategies
                  ├── farming.md         # XP/material farming
                  └── collectibles.md    # Collectibles & missables
```

## Tech Stack

| Component | Stack |
|-----------|-------|
| **Web** | React 19, Vite 6, React Router 7, Tailwind CSS 4, TypeScript |
| **Mobile** | React Native 0.81, Expo SDK 54, Expo Router 6, TypeScript |
| **API** | Hono 4.7, Cloudflare Workers, Vercel AI SDK 6, Zod |
| **Package Manager** | **Bun only** (workspaces) |

## Commands

**Always use Bun. Never use npm, pnpm, yarn, or any other package manager.**

```bash
# Install dependencies (from root)
bun install

# Web app
cd apps/web && bun run dev

# Mobile app (requires Xcode)
cd apps/mobile && bunx expo run:ios

# API local dev
cd apps/api && bun run dev

# Type checking
cd apps/web && bun run typecheck
cd apps/mobile && bunx tsc --noEmit
cd apps/api && bun run typecheck
```

## API Contract

### `POST /v1/picto-analyses`

**Request:**
```typescript
{
  image: string;      // Base64-encoded image data
  mimeType?: string;  // Optional MIME type (defaults to image/jpeg)
}
```

**Response:**
```typescript
{
  markdown: string;   // Markdown table with Character, Picto, Reason columns
}
```

**Error Response:**
```typescript
{
  code: ErrorCode;    // INVALID_IMAGE | IMAGE_TOO_LARGE | VISION_FAILED | SEARCH_FAILED | GENERATION_FAILED | UNKNOWN_ERROR
  message: string;
}
```

## Guidelines for AI Agents

### Do

- Use shared types from `@clair-obscur/shared` for API contracts
- Handle vision model failures gracefully with user-friendly error messages
- Use Bun for all package management and script execution
- Compress images before upload (web uses `browser-image-compression`, mobile uses `react-native-compressor`)
- Convert HEIC images to JPEG before upload (web uses `heic-to`)

### Do Not

- **Never use npm, pnpm, yarn, or any package manager other than Bun**
- **Never suggest or change AI models** - models are configured via `wrangler.toml`
- Never skip image compression/conversion steps

## Environment Variables

### Web App (`apps/web/.env`)
```env
VITE_API_URL=http://localhost:8787
VITE_USE_MOCK=false  # Set to true for mock responses during development
```

### Mobile App (`apps/mobile/.env`)
```env
EXPO_PUBLIC_API_URL=http://localhost:8787
EXPO_PUBLIC_USE_MOCK=false  # Set to true for mock responses during development
```

### API (`apps/api/` via wrangler secrets)
```env
AI_GATEWAY_API_KEY   # AI gateway API key
AI_MODEL             # Model identifier (configured in wrangler.toml)
```

## Key Services

### Vision Service (`services/vision.ts`)
Analyzes uploaded images to detect:
- **Pictos**: Name, description, and Luminas from the equipment screen
- **Party members**: Characters visible in portrait thumbnails (Gustave, Lune, Maelle, Sciel, Verso, Monoco)

### Skill Service (`services/skill.ts`)
Provides the `readSkillReference` tool that the agent uses to access game knowledge. References are bundled at build time from `apps/api/skill/`.

### Agent Service (`services/agent.ts`)
Creates a `ToolLoopAgent` that:
1. Receives detected Pictos and party composition
2. Reads relevant skill references using the tool
3. Generates personalized allocation recommendations

**Response Format**: The agent outputs a markdown table:

| Character | Picto | Reason |
|-----------|-------|--------|
| Gustave | Marking Shots | Apply Mark debuff |
| Lune | Critical Burn | Essential fire synergy |

- One row per Picto assignment (3 Pictos per character)
- Reason column: 2-4 words explaining the synergy
