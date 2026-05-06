# FreeApi-Project

A collection of small Vite + React demo apps that consume free public APIs. Each app is a self-contained mini-project demonstrating fetching data, rendering lists/cards, and simple UI patterns (loading state, forms, etc.). Use these projects to learn, prototype, or adapt components for your own apps.

## Projects

- `authentication-app` — Simple auth UI with `LoginForm`, `RegisterForm`, and `UserPanel` components (demo authentication flows and loading states).
- `meals-listing` — Fetches and displays meals from a free meals API; demonstrates list rendering and card layout.
- `quotes-listing` — Shows random or curated quotes using a public quotes API.
- `random-cat` — Retrieves random cat images (image fetching and display patterns).
- `random-jokes` — Fetches random jokes and displays them in cards.
- `random-products` — Shows product-like data from a free products API.
- `random-users` — Lists random user profiles (avatars, names, details).
- `youtube-videos-listing` — Demonstrates a simple videos listing (search/list UI) using a public videos API.

## Requirements

- Node.js 16+ (recommended) or compatible LTS version
- npm (or yarn/pnpm) to install dependencies

## Quickstart (per project)

1. Open a terminal and change into the project directory you want to run. Example:

```bash
cd authentication-app
```

2. Install dependencies:

```bash
npm install
# or
# yarn
```

3. Start the dev server (Vite):

```bash
npm run dev
```

4. Open the printed local URL (usually `http://localhost:5173`) in your browser.

To build for production:

```bash
npm run build
```

To preview a production build locally:

```bash
npm run preview
```

Notes:

- Each micro-project is independent so you can install and run only the ones you need.
- If you prefer, run multiple projects in different terminals on different ports.

## Repository Structure

- `authentication-app/` — auth demo, `src/components/LoadingState.jsx`, `LoginForm.jsx`, `RegisterForm.jsx`, `UserPanel.jsx`
- `meals-listing/` — meals listing demo
- `quotes-listing/` — quotes listing demo
- `random-cat/` — cat images demo
- `random-jokes/` — jokes demo
- `random-products/` — products demo
- `random-users/` — users demo
- `youtube-videos-listing/` — videos listing demo

Each project contains:

- `index.html` — Vite entry
- `package.json` — scripts and dependencies
- `vite.config.js` — Vite config
- `src/` — React source files
