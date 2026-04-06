# research-lab-website

A modern academic / research group website built with Next.js App Router, Tailwind CSS, and shadcn/ui.

## Local development

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
npm run build
npm run start
```

## Deploy (Vercel)

- Push the repository to GitHub/GitLab/Bitbucket.
- Import the project in Vercel.
- Framework preset: Next.js (auto-detected).
- Build command: `npm run build`
- Output: default (Next.js)
- Node version: use Vercel default unless you need to pin one.

Notes:
- Remote images (Unsplash / placeholder) are allowed via `next.config.ts` image remote patterns.
- Metadata (Open Graph + Twitter) is configured via Next.js `metadata` exports.
