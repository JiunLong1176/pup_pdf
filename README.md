# 🐾 PupPDF

> The friendliest PDF merger on the web.

Combine multiple PDF files into one — right in your browser. No uploads, no server, no data leaves your device.

---

## Features

- **Drag & drop** — drop a whole folder of PDFs at once
- **100+ files** — no arbitrary limits, merges entirely in-browser
- **Reorder by drag** — rearrange files before combining
- **Real page counts** — reads actual metadata from each PDF
- **Rename output** — click to customize the output filename
- **Download instantly** — get your merged PDF with one click
- **Dark mode** — toggle between light and dark theme
- **Paw cursor** — because why not 🐾

## Tech

- [Next.js 16](https://nextjs.org) (App Router)
- [pdf-lib](https://pdf-lib.js.org) — client-side PDF merging
- TypeScript
- CSS custom properties (no Tailwind)
- Google Fonts — [Caveat](https://fonts.google.com/specimen/Caveat) + [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
pup-pdf/
├── app/              # Next.js App Router (routes + global styles)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/       # UI components + SVG puppy illustrations
│   ├── App.tsx       # Main state machine
│   ├── Header.tsx
│   ├── DropZone.tsx
│   ├── FileList.tsx
│   ├── FileRow.tsx
│   ├── CombiningView.tsx
│   ├── DoneView.tsx
│   ├── BackgroundDecor.tsx
│   └── puppies/      # SVG illustrations (Puppy, RunningPuppy, etc.)
├── hooks/
│   └── usePdfMerge.ts
├── lib/
│   ├── pdf-merge.ts  # pdf-lib integration
│   └── theme.ts      # Color tokens
├── types/
│   └── index.ts
├── public/           # Static assets
├── prototype/        # Original design prototype (reference only)
├── next.config.ts
└── package.json
```

## Deploy

This app deploys to [Vercel](https://vercel.com) with zero configuration.

1. Push to GitHub
2. Import on Vercel — set **Root Directory** to `app`
3. Deploy

No environment variables required.

## Privacy

All processing happens locally in your browser. Your files are never uploaded to any server.

---

Designed in Claude · Built with Next.js
