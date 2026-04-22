# PrepPrime — 3PL & Amazon FBA Prep Website

PrepPrime is a demo / working codebase for a 3PL / Amazon FBA prep company website built with React, TypeScript, Vite and Tailwind. This repository contains the marketing site, FAQ, and a small client-side chatbot that answers common questions about FBA/FBM operations.

---

## Project overview

- Tech: React + TypeScript, Vite, Tailwind CSS, TanStack Router
- Purpose: Marketing website for a 3PL provider with informational pages and a lightweight client-side chatbot for quick SOP answers.
- Notable features:
  - File-based routes in `src/routes/` (home, contact, faq, services, storage-calculator, how-we-work, fba-fbm, etc.)
  - Global layout via `src/components/PageShell.tsx` and page header `PageHeader`
  - Floating Chatbot component: `src/components/ui/chatbot.tsx` (client-side, keyword-driven)
  - FAQ data and matching logic: `src/data/faq.ts` (keyword arrays + `findAnswer` helper)
  - FBA & FBM page with SOP content: `src/routes/fba-fbm.tsx`

---

## Getting started (local development)

Requirements

- Node.js (LTS recommended). The project was developed with modern Node versions — if you see engine warnings during install, they are not fatal but consider using a recent LTS.

Install and run

1. Open a terminal in the project folder:

```bash
cd /home/omer/Downloads/Website-de-Prepprime/prepprime
npm install
```

2. Start the dev server (Vite):

```bash
npm run dev
```

3. The dev server will print a local URL (Vite picks an available port, e.g. `http://localhost:8081`). Open that in your browser.

Type check / build

```bash
npx tsc --noEmit     # TypeScript typecheck
npm run build        # Create production build
npm run preview      # Preview production build locally
```

---

## Where to find things

- Routes / pages: `src/routes/` — each file is a page (e.g. `index.tsx`, `faq.tsx`, `fba-fbm.tsx`).
- Layout: `src/components/PageShell.tsx` and `src/components/layout/*` (Header, Footer).
- Chatbot UI: `src/components/ui/chatbot.tsx` (small client-side widget). The chat is mounted in `PageShell` and also explicitly added to `HomePage` as the home page doesn't use `PageShell`.
- FAQ matching data: `src/data/faq.ts` — typed `FAQItem[]` + `findAnswer(message)` helper. This is the canonical source used by the Chatbot.
- Assets (images, icons): `src/assets/`.

---

## Chatbot behavior

- The chatbot is client-side only and uses `src/data/faq.ts` to match user messages against keyword lists. It supports natural-sentence matching (e.g., "what are your receiving hours?" will match the `receiving hours` keyword).
- If multiple FAQ entries match the message, responses are concatenated (separated by a blank line).
- Unmatched queries return a friendly fallback asking users to contact support.

If you'd like to integrate a server-side LLM or external FAQ store, replace the `findAnswer` implementation with an API call or retrieval step.

---

## Development notes & suggestions

- Tailwind lint notes: the project occasionally suggests replacing arbitrary values with design tokens (e.g., `md:w-[30rem]` → `md:w-120`). These are stylistic suggestions and not required to run.
- Routes are file-based but use TanStack Router — be mindful of named exports in route files for code-splitting (TanStack gives an optimization hint in the console).
- The `faq` data module is the single source of truth for chatbot answers — update `src/data/faq.ts` to add or change answers.

---

## Contributing

- Fork or branch, add changes, and open a PR. Keep UI changes consistent with existing Tailwind utility patterns.
- If adding FAQ items, prefer to add them to `src/data/faq.ts` with multiple keyword variants for better matching.

---

## Contact

For production deployment, credentials, or API integration questions, reach out to the project owner or PrepPrime operations lead.

---

License: MIT (placeholder)