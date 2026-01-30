# AGENTS.md

Guidance for AI coding agents working on this repository.

## Project Overview

**Clair Obscur** is an AI-powered companion app for "Clair Obscur: Expedition 33". Users photograph their TV/monitor showing the Pictos screen, and the app suggests optimal Picto allocation to characters.

## Architecture

```
apps/
  web/       # React + Vite web app (primary client)
  mobile/    # React Native (Expo) iOS app
  api/       # Hono on Cloudflare Workers (backend)
packages/
  shared/    # Shared TypeScript types (@clair-obscur/shared)
```

### Data Flow

```
User captures image → Web/Mobile app → POST /v1/picto-analyses
                                              ↓
                                       Vision analysis (detect Pictos)
                                              ↓
                                       AI generation (markdown suggestions)
                                              ↓
                                       JSON response with markdown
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
  markdown: string;   // Markdown content with allocation suggestions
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
```

### Mobile App (`apps/mobile/.env`)
```env
EXPO_PUBLIC_USE_MOCK=true
EXPO_PUBLIC_API_URL=http://localhost:8787
```

### API (`apps/api/` via wrangler secrets)
```env
AI_GATEWAY_API_KEY   # AI gateway API key
AI_MODEL             # Model identifier (configured in wrangler.toml)
```
