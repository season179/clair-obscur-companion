# Picto Planner PRD

> For development setup and commands, see [README.md](../README.md).

## Overview

**Product**: Clair Obscur - AI Companion App
**Feature**: Picto Planner (MVP)
**Target Platform**: iOS
**Target User**: Single developer (MVP phase)

## Problem Statement

When playing "Clair Obscur: Expedition 33", players need to allocate Pictos to characters optimally. Currently, this requires:
1. Pausing the game
2. Manually searching the internet for Picto information
3. Cross-referencing character builds and synergies
4. Making allocation decisions based on fragmented information

This process is tedious and breaks immersion.

## Solution

A mobile companion app that:
1. Captures a photo of the in-game Pictos screen
2. Analyzes the image using AI vision
3. Searches the web for relevant Picto data
4. Returns optimized allocation suggestions in markdown format

## Success Metric

- **Primary**: 80% of analyses return useful, actionable suggestions

## User Flow

```
┌─────────────────────────────────────────────────────────────┐
│                         APP LAUNCH                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                        HOME SCREEN                          │
│                                                             │
│    ┌─────────────────────────────────────────────────┐     │
│    │                                                  │     │
│    │           [  Take Photo  ]                       │     │
│    │                                                  │     │
│    │           [  Choose from Library  ]              │     │
│    │                                                  │     │
│    └─────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      PROCESSING SCREEN                      │
│                                                             │
│              ◐  Analyzing image...                          │
│              ◓  Searching for Picto data...                 │
│              ◑  Generating suggestions...                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│      RESULTS SCREEN      │    │      ERROR SCREEN        │
│                          │    │                          │
│  Rendered markdown with  │    │  Error message with      │
│  tables and suggestions  │    │  "Try Again" button      │
│                          │    │                          │
│  [ Analyze Another ]     │    │  [ Try Again ]           │
│                          │    │  [ Go Home ]             │
└──────────────────────────┘    └──────────────────────────┘
```

## Functional Requirements

### Mobile App (React Native - iOS)

| ID | Requirement | Acceptance Criteria |
|----|-------------|---------------------|
| M1 | Camera capture | User can take a photo using device camera |
| M2 | Photo library | User can select an image from photo library |
| M3 | Image upload | App sends base64-encoded image to backend API |
| M4 | Progress display | App shows staged progress: "Analyzing...", "Searching...", "Generating..." |
| M5 | Markdown rendering | App renders markdown response including tables |
| M6 | Error handling | App displays user-friendly error messages with retry option |
| M7 | New analysis | User can start a new analysis from results screen |

### Backend API (Hono - Cloudflare Workers)

| ID | Requirement | Acceptance Criteria |
|----|-------------|---------------------|
| B1 | Image endpoint | `POST /v1/picto-analyses` accepts base64 image |
| B2 | Image validation | Validates image format and rejects invalid inputs |
| B3 | Vision analysis | Sends image to vision model via AI SDK |
| B4 | Web search | Searches for Picto information using Tavily/Brave |
| B5 | Suggestion generation | Generates markdown suggestions based on analysis + search |
| B6 | Streaming response | Returns progress stages via SSE/streaming |
| B7 | Error responses | Returns structured errors with appropriate HTTP codes |

## API Contract

### Request

```
POST /v1/picto-analyses
Content-Type: application/json

{
  "image": "<base64-encoded-string>"
}
```

### Response (Server-Sent Events)

```
event: progress
data: {"stage": "analyzing", "message": "Analyzing image..."}

event: progress
data: {"stage": "searching", "message": "Searching for Picto data..."}

event: progress
data: {"stage": "generating", "message": "Generating suggestions..."}

event: complete
data: {"stage": "complete", "markdown": "## Suggested Picto Allocation\n\n| Character | Picto | Reason |\n|..."}
```

### Error Response

```json
{
  "error": {
    "code": "IMAGE_UNREADABLE | NO_PICTOS_DETECTED | SEARCH_FAILED | GENERATION_FAILED",
    "message": "Human-readable description"
  }
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success (streaming response) |
| 400 | Bad request (invalid image format, missing field) |
| 422 | Unprocessable (image unreadable, no pictos detected) |
| 502 | Upstream failure (search API or vision model failed) |

## Technical Constraints

- **Mobile**: React Native, iOS only, Expo (development build required)
- **Backend**: Hono on Cloudflare Workers
- **AI**: Vercel AI SDK (model configured by user, not hardcoded)
- **Search**: Tavily or Brave Search API
- **Shared**: TypeScript types in `packages/shared`

## Out of Scope (MVP)

- Android support
- User authentication
- Analysis history
- Rate limiting
- Onboarding/tutorials
- Photo quality guidance

## Parallel Development Strategy

Mobile and backend can be developed simultaneously:

- **Mobile** mocks the API using the contract above
- **Backend** tests via curl/Postman with sample images
- **Shared types** in `packages/shared` ensure contract alignment

Integration testing occurs when both sides are ready.
