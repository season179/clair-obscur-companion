# Clair Obscur

AI-powered companion app for "Clair Obscur: Expedition 33". Photograph your Pictos screen and get optimal allocation suggestions.

> **Documentation**: [Product Requirements](./docs/picto-planner-prd.md) | [Agent Guidelines](./AGENTS.md)

## Prerequisites

- [Bun](https://bun.sh/) (v1.0+)
- [Xcode](https://developer.apple.com/xcode/) (for iOS simulator)
- iOS Simulator or physical iOS device

## Quick Start

```bash
# Install dependencies
bun install

# Build and run mobile app (requires Xcode)
cd apps/mobile
bunx expo prebuild
bunx expo run:ios
```

> **Note**: This app requires a development build (not Expo Go) due to native modules like `react-native-compressor`.

The app launches with mock mode enabled by default, so you can test the full flow without setting up the backend.

## Project Structure

```
apps/
  mobile/     # React Native (Expo) iOS app
  api/        # Hono on Cloudflare Workers (backend)
packages/
  shared/     # Shared TypeScript types
```

## Mobile App

### Running

```bash
cd apps/mobile

# First time: generate native project and build
bunx expo prebuild
bunx expo run:ios

# Subsequent runs: just rebuild
bunx expo run:ios

# Or start Expo dev server only (after initial build)
bun run start
```

### Environment Variables

Create `.env` in `apps/mobile/`:

```env
EXPO_PUBLIC_USE_MOCK=true          # Use mock API (set to false for real API)
EXPO_PUBLIC_API_URL=http://localhost:8787  # API endpoint
```

### Usage

1. Tap "Take Photo" or "Choose from Library"
2. Capture/select your Pictos screen
3. Wait for analysis (3 stages: analyzing → searching → generating)
4. View allocation suggestions in markdown format

## API (Backend)

### Local Development

```bash
cd apps/api

# Install wrangler if needed
bun add -g wrangler

# Start local dev server
bun run dev
```

### Environment Variables

Set secrets via wrangler:

```bash
wrangler secret put AI_GATEWAY_API_KEY
wrangler secret put TAVILY_API_KEY
```

### Deployment

```bash
cd apps/api
bun run deploy
```

## Development

### Type Checking

```bash
# Mobile app
cd apps/mobile && bunx tsc --noEmit

# API
cd apps/api && bun run typecheck
```

### Shared Types

The `@clair-obscur/shared` package contains:
- `PictoAnalysisRequest` - API request body
- `ProgressEvent` / `CompleteEvent` - SSE event types
- `ErrorCode` / `ErrorResponse` - Error handling types

Import in apps:
```typescript
import type { SSEEvent, ErrorCode } from "@clair-obscur/shared";
```

## Tech Stack

- **Mobile**: React Native, Expo SDK 54, Expo Router, TypeScript
- **Backend**: Hono, Cloudflare Workers, Vercel AI SDK
- **Search**: Tavily API
- **Package Manager**: Bun with workspaces
