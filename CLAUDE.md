# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

# PupPDF — Project Documentation

## Overview

A dog-themed PDF merging web app. Built from a Claude design prototype (`/prototype/`). All PDF merging runs entirely in the browser via `pdf-lib` — no server, no upload limits, files never leave the device.

## Structure

```
pup-pdf/
├── prototype/          # Original Claude design prototype (reference only, do not edit)
├── app/                # Next.js App Router directory (pages, layouts, etc.)
├── components/         # React components
├── lib/                # PDF merging utilities
├── types/              # TypeScript types
├── public/             # Static assets
├── next.config.ts      # Next.js config (repo root)
└── package.json        # package.json at repo root — Vercel deploys from root, not app/
```

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| PDF engine | `pdf-lib` — client-side only |
| Styling | Inline styles + CSS custom properties (no Tailwind) |
| Fonts | `next/font/google` — Caveat + Plus Jakarta Sans |
| Deploy target | Vercel |

## Running Locally

```bash
cd app
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Architecture

### State machine (`components/App.tsx`)

```
idle ──[startCombine]──► combining ──[done + 450ms delay]──► done
done ──[reset]──────────────────────────────────────────────► idle
```

All state lives in `App.tsx`. Child components are purely presentational and receive props/callbacks.

### Key files

| File | Purpose |
|---|---|
| `app/app/globals.css` | CSS custom properties for light/dark theme, scrollbar, paw cursor |
| `app/app/layout.tsx` | Root layout — fonts, `<html data-theme>` attribute |
| `app/components/App.tsx` | Main state machine, all top-level state |
| `app/components/Header.tsx` | Logo + dark mode toggle + paw cursor toggle |
| `app/components/DropZone.tsx` | Drag-drop upload area + feature cards |
| `app/components/FileList.tsx` | File table with drag-to-reorder + combine bar |
| `app/components/FileRow.tsx` | Single draggable file row |
| `app/components/CombiningView.tsx` | Animated running puppy + real progress bar |
| `app/components/DoneView.tsx` | Completion screen with download button |
| `app/components/BackgroundDecor.tsx` | Fixed pawprints + sleeping puppy corner |
| `app/components/puppies/` | SVG puppy illustrations (Puppy, SittingPuppy, SleepingPuppy, RunningPuppy, Paw, Bone, Heart) |
| `app/lib/pdf-merge.ts` | `getPageCount(file)` + `mergePdfs(files, onProgress)` via pdf-lib |
| `app/lib/theme.ts` | Light/dark color token objects |
| `app/types/index.ts` | `PdfFile`, `Stage`, `HeadMood` types |

### Theming

CSS custom properties on `<html data-theme="light|dark">`:

```css
--bg  --card  --card-edge  --ink  --ink-dim  --caramel  --cream  --accent-bg  --drop-bg
```

Dark mode is toggled by `App.tsx` flipping the `data-theme` attribute. No CSS media queries used.

### Paw cursor

Implemented via SVG data URIs in `globals.css` on `[data-paw-cursor="true"]`. Caramel fill (`#D4A574`) with ink border in light mode; lighter caramel (`#E0B584`) with cream border in dark mode. **Enabled by default** (`useState(true)` in App.tsx). Toggled by the 🐾 button in the header.

### PDF merging

`lib/pdf-merge.ts` uses `pdf-lib`:
- `getPageCount(file)` — reads page count when a file is added (async, updates state per file)
- `mergePdfs(files, onProgress)` — loops files one at a time, calls `onProgress` after each, returns `Uint8Array`
- Progress is **real** (per-file), not simulated
- Download uses `URL.createObjectURL` + hidden `<a>` click + `URL.revokeObjectURL`

### Drag-and-drop reorder

Uses the HTML5 drag API (`draggable`, `onDragStart`, `onDragOver`, `onDrop`, `onDragEnd`). State: `dragId` (file being dragged) and `overId` (file being hovered over). On drop, splices the files array.

## Deploying to Vercel

1. Push the repo to GitHub
2. Import on Vercel — leave **Root Directory** blank (repo root, not `app`)
3. No environment variables needed
4. Framework preset: Next.js (auto-detected)

## Prototype vs Production differences

| Prototype | Production |
|---|---|
| Fake Chrome browser wrapper | App fills full viewport |
| Simulated progress (random increments) | Real progress (per-file) |
| Random fake page counts and file sizes | Real values read from pdf-lib and File API |
| Tweaks panel (designer tool) | Dark mode + paw cursor toggles in header |
| Demo/mock file pool | Real uploaded PDFs only |