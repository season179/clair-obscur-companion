# PRD.md - Picto Planner MVP Tasks

This file contains tasks for implementing the Picto Planner feature. Tasks are structured for parallel development of mobile and backend.

## Task Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           PHASE 0: SETUP                                │
│                                                                         │
│  [T0.1] Initialize shared types package                                 │
│                          │                                              │
│            ┌─────────────┴─────────────┐                                │
│            ▼                           ▼                                │
│  ┌─────────────────────┐     ┌─────────────────────┐                   │
│  │   PHASE 1: MOBILE   │     │   PHASE 1: BACKEND  │                   │
│  │   (Parallel)        │     │   (Parallel)        │                   │
│  │                     │     │                     │                   │
│  │ [T1.1] Init Expo    │     │ [T1.4] Init Hono    │                   │
│  │ [T1.2] Camera/Photo │     │ [T1.5] API endpoint │                   │
│  │ [T1.3] UI screens   │     │ [T1.6] AI + Search  │                   │
│  └─────────────────────┘     └─────────────────────┘                   │
│            │                           │                                │
│            └─────────────┬─────────────┘                                │
│                          ▼                                              │
│                  PHASE 2: INTEGRATION                                   │
│                  [T2.1] Connect & Test                                  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 0: Setup

### T0.1: Initialize Shared Types Package

**Goal**: Create shared TypeScript types for API contract

**Location**: `packages/shared`

**Tasks**:
1. Initialize package with TypeScript
2. Define request/response types:
   ```typescript
   // Request
   interface PictoAnalysisRequest {
     image: string; // base64
   }

   // Progress event
   interface ProgressEvent {
     stage: 'analyzing' | 'searching' | 'generating';
     message: string;
   }

   // Complete event
   interface CompleteEvent {
     stage: 'complete';
     markdown: string;
   }

   // Error response
   interface ErrorResponse {
     error: {
       code: 'IMAGE_UNREADABLE' | 'NO_PICTOS_DETECTED' | 'SEARCH_FAILED' | 'GENERATION_FAILED';
       message: string;
     };
   }
   ```
3. Export types for mobile and backend consumption

**Acceptance Criteria**:
- [ ] Package builds without errors
- [ ] Types are importable from both `apps/mobile` and `apps/api`

<promise>COMPLETE</promise> when package builds and exports types correctly.
<promise>BLOCKED</promise> if TypeScript setup fails after 3 attempts.

---

## Phase 1: Mobile (Parallel Track)

### T1.1: Initialize React Native App

**Goal**: Set up Expo React Native project for iOS

**Location**: `apps/mobile`

**Tasks**:
1. Initialize Expo project with TypeScript template
2. Configure for iOS only
3. Set up project structure:
   ```
   apps/mobile/
   ├── app/              # Expo Router screens
   ├── components/       # Reusable components
   ├── lib/              # Utilities, API client
   └── package.json
   ```
4. Install dependencies:
   - Markdown renderer (research and choose based on ratings/reviews)
   - Image picker library
5. Verify app runs on iOS simulator

**Acceptance Criteria**:
- [ ] App launches on iOS simulator
- [ ] TypeScript configured correctly
- [ ] Can import types from `packages/shared`

<promise>COMPLETE</promise> when app runs on iOS simulator.
<promise>BLOCKED</promise> if Expo init fails or simulator issues persist.

---

### T1.2: Implement Image Capture

**Goal**: Allow user to take photo or select from library

**Location**: `apps/mobile`

**Tasks**:
1. Implement camera capture using Expo Camera or expo-image-picker
2. Implement photo library picker
3. Convert selected image to base64
4. Create reusable hook: `useImagePicker`

**Acceptance Criteria**:
- [ ] User can take a photo with camera
- [ ] User can select from photo library
- [ ] Selected image is converted to base64 string
- [ ] Permissions handled correctly

<promise>COMPLETE</promise> when both capture methods work and return base64.
<promise>BLOCKED</promise> if permission issues cannot be resolved.

---

### T1.3: Implement UI Screens

**Goal**: Build all app screens with mock API

**Location**: `apps/mobile`

**Screens**:

#### Home Screen
- Two buttons: "Take Photo" and "Choose from Library"
- Clean, minimal design

#### Processing Screen
- Displays progress stages with visual indicators
- Stages: "Analyzing image...", "Searching for Picto data...", "Generating suggestions..."
- Shows current stage highlighted, completed stages checked

#### Results Screen
- Renders markdown response (text + tables)
- "Analyze Another" button to return home

#### Error Screen
- Displays error message based on error code
- "Try Again" button (retries with same image)
- "Go Home" button (returns to home)

**Tasks**:
1. Create API client with mock responses for development
2. Implement Home screen with navigation
3. Implement Processing screen with SSE handling
4. Implement Results screen with markdown rendering
5. Implement Error screen with retry logic

**Acceptance Criteria**:
- [ ] All screens match user flow from PRD
- [ ] Mock API integration works end-to-end
- [ ] Progress stages update correctly
- [ ] Markdown renders with tables
- [ ] Error states display correctly with retry

<promise>COMPLETE</promise> when all screens work with mock API.
<promise>BLOCKED</promise> if markdown rendering library issues cannot be resolved.

---

## Phase 1: Backend (Parallel Track)

### T1.4: Initialize Hono API

**Goal**: Set up Hono project for Cloudflare Workers

**Location**: `apps/api`

**Tasks**:
1. Initialize Hono project with Cloudflare Workers template
2. Configure TypeScript
3. Set up project structure:
   ```
   apps/api/
   ├── src/
   │   ├── index.ts        # Entry point, routes
   │   ├── routes/         # Route handlers
   │   ├── services/       # Business logic
   │   └── lib/            # Utilities
   ├── wrangler.toml       # Cloudflare config
   └── package.json
   ```
4. Configure environment variables for API keys (AI model, search API)
5. Verify local development works with `wrangler dev`

**Acceptance Criteria**:
- [ ] `wrangler dev` starts local server
- [ ] Health check endpoint responds
- [ ] Can import types from `packages/shared`
- [ ] Environment variables configured

<promise>COMPLETE</promise> when local dev server runs and health check works.
<promise>BLOCKED</promise> if Cloudflare Workers setup fails.

---

### T1.5: Implement API Endpoint

**Goal**: Create `/v1/picto-analyses` endpoint with SSE streaming

**Location**: `apps/api`

**Tasks**:
1. Create `POST /v1/picto-analyses` route
2. Validate request body (image field required, valid base64)
3. Implement SSE streaming response
4. Return progress events during processing
5. Return complete event with markdown on success
6. Return structured errors with correct HTTP codes:
   - 400: Invalid request
   - 422: Unprocessable (image issues)
   - 502: Upstream failures

**Acceptance Criteria**:
- [ ] Endpoint accepts POST with base64 image
- [ ] Invalid requests return 400
- [ ] SSE streaming works correctly
- [ ] Progress events sent during processing
- [ ] Errors return correct codes and structure

<promise>COMPLETE</promise> when endpoint handles all cases correctly.
<promise>BLOCKED</promise> if SSE streaming on Cloudflare Workers has issues.

---

### T1.6: Implement AI and Search Integration

**Goal**: Integrate vision model and web search

**Location**: `apps/api`

**Tasks**:
1. Set up Vercel AI SDK
2. Configure vision model (user will specify model, do NOT hardcode)
3. Create service to analyze image:
   - Send to vision model
   - Extract Picto information from response
4. Integrate search API (Tavily or Brave):
   - Search for extracted Picto names
   - Gather allocation recommendations
5. Create service to generate suggestions:
   - Combine vision analysis + search results
   - Generate markdown with tables
6. Handle errors at each stage:
   - Vision model fails → `GENERATION_FAILED`
   - No pictos detected → `NO_PICTOS_DETECTED`
   - Image unreadable → `IMAGE_UNREADABLE`
   - Search fails → `SEARCH_FAILED`

**Acceptance Criteria**:
- [ ] Vision model analyzes image correctly
- [ ] Search retrieves relevant Picto information
- [ ] Markdown suggestions generated with tables
- [ ] All error cases handled with correct codes
- [ ] Model is configurable, not hardcoded

<promise>COMPLETE</promise> when end-to-end processing works.
<promise>BLOCKED</promise> if API integrations fail after troubleshooting.

---

## Phase 2: Integration

### T2.1: Integration Testing

**Goal**: Connect mobile app to real backend and verify end-to-end flow

**Prerequisites**: T1.3 and T1.6 complete

**Tasks**:
1. Update mobile API client to point to deployed/local backend
2. Test happy path: photo → analysis → suggestions
3. Test error scenarios:
   - Blurry/unreadable image
   - Non-game screenshot
   - Network failure
4. Verify progress stages display correctly
5. Verify markdown renders correctly
6. Fix any integration issues

**Acceptance Criteria**:
- [ ] End-to-end flow works with real backend
- [ ] Progress stages sync correctly
- [ ] Errors display appropriately
- [ ] 80% of test images return useful suggestions (success metric)

<promise>COMPLETE</promise> when end-to-end flow works reliably.
<promise>BLOCKED</promise> if fundamental integration issues cannot be resolved.

---

## Development Commands

### Shared (`packages/shared`)
```bash
cd packages/shared
bun install        # Install dependencies
bun run build      # Build types
```

### Mobile (`apps/mobile`)
```bash
cd apps/mobile
bun install              # Install dependencies
bun run ios              # Run on iOS simulator
bun run lint             # Lint code
```

### API (`apps/api`)
```bash
cd apps/api
bun install              # Install dependencies
bun run dev              # Local dev server (wrangler dev)
bun run deploy           # Deploy to Cloudflare Workers
bun run lint             # Lint code
```

---

## Notes

- Mobile and Backend Phase 1 tasks can run in parallel
- Both depend on T0.1 (shared types) being complete first
- Integration (Phase 2) requires both parallel tracks complete
- AI model configuration is user-controlled - never hardcode or suggest models
