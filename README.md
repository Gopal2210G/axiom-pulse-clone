# Pulse — Token Discovery (Axiom Replica)

This repository contains a Next.js (App Router) TypeScript implementation of a token discovery table loosely modeled after Axiom Trade's Pulse page. It demonstrates:

- Pixel-conscious table UI with hover, tooltips, popovers, modal details
- Mock real-time price updates via a WebSocket-like interval
- Loading skeletons and error UI
- Tailwind CSS for styling
- Redux Toolkit for state, React Query for fetch lifecycle

Quick start

1. Install deps (Windows cmd):

```cmd
cd c:\Users\gopal\Downloads\e_frontend
npm install
npm run dev
```

2. Open `http://localhost:3000/pulse`.

Notes & Deliverables

- Commit history: this scaffold includes the initial files for the task.
- Vercel: create a new project and point to this repository; Next.js is supported out of the box.
- Video: record a short screencast showing the page at desktop and mobile widths, and mock real-time price updates.

Next steps (suggested):

- Wire up visual-regression tests (Percy or Playwright) to verify <= 2px diff.
- Add accessibility/aria improvements and Radix UI components if desired.
- Add Lighthouse scripts and CI.
