# Configuration

## Environment variables

Each app has a template named `.env.example`. Copy it, then edit the copy. The copies (`server/.env` and `client/.env.local`) are ignored by Git, so secrets never get committed.

### API (`server/.env`)

| Variable | Default | Purpose |
|---|---|---|
| `MONGO_URI` | none (required) | MongoDB connection string. The API stops at startup if it is missing. |
| `PORT` | `4000` | Port the API listens on. |
| `CLIENT_URL` | `http://localhost:3000` | The frontend's address. The API's CORS settings allow only this origin. |

### Frontend (`client/.env.local`)

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | Base URL of the API, with no trailing slash. |

`NEXT_PUBLIC_` values are built into the browser JavaScript when the frontend starts in dev mode or is built with `next build`. Changing one has no effect on a running app, so restart `npm run dev` or rebuild after editing it. Real environment variables take priority over `.env.local`, which is how CI sets the value.

## npm scripts

Run these inside `server/` or `client/`.

### `server/`

| Script | What it does |
|---|---|
| `npm run dev` | Runs the API with automatic restarts on file changes (`tsx watch`). |
| `npm run build` | Compiles TypeScript from `src/` into `dist/`. |
| `npm start` | Runs the compiled API (`node dist/index.js`). Run `build` first. |
| `npm run typecheck` | Type-checks without producing output. |
| `npm test` | Not implemented yet. |

### `client/`

| Script | What it does |
|---|---|
| `npm run dev` | Starts the Next.js dev server. |
| `npm run build` | Builds the production app. |
| `npm start` | Serves the production build. Run `build` first. |
| `npm run lint` | Runs ESLint. |
| `npm run cy:run` | Runs the Cypress end-to-end tests headlessly. |
| `npm run cy:open` | Opens the interactive Cypress app. |
