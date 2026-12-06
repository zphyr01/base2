## Bit

Bit is a project that works as a learning platform as well as an archive for low level programming and mastery, from digital circuits to how tech work in today's world.
:

## Status

Bit is in **early development**. The foundation is in place, but the learning material is still yet to be added.

**Working today**

- a Next.js frontend that talks to an Express API, which connects to MongoDB when it starts.
- End to end and component tests (Cypress), run automatically by GitHub Actions on every push and pull request

**Not built yet**

- Learning content and learning paths, (focus of version 1)
- Interactive tools and progress tracking.
- Docker containers and cloud deployment on Azure. See [roadmap](docs/roadmap.md).

## How it works

Bit is a **decoupled full-stack app**: a Next.js frontend, an Express API and a MongoDB database. The frontend and the API are separate processes talking to each other via HTTP

```mermaid
flowchart LR
 Browser["Browser"]
 Client["Next.js client</br>localhost:3000"]
 Server["Express API</br>localhost:4000"]
 DB[("MongoDB</br>database: bit")]

 Browser -->|"loads the page"| Client
 Browser -->|"fetch /api/health"| Server
 Server -->| "Mongoose(connected at startup)"| DB
```

The browser loads the page from the Next.js client, then the page's JavaScript calls the API directly. Next.js doesnt proxy these calls.

### Process

1. Open `http:\\localhost:3000`. Next.js returns the home page
2. The `BackendStatus` component from the client sends a `GET /api/health` to the API, The API address comes from `NEXT_PUBLIC_API_URL` and defaults to `http://localhost:4000`.
3. Browsers treat different ports as different origins, so the API only answers because its CORS settings allow the frontend's address (`CLIENT_URL`).
4. The API replies `{"status":"ok","service":"bit-api"}`, and the page shows "Backend says: ok".

The API connects to MongoDB **before** it starts listening, and exits if the connection fails. So a healthy response also means the database was reachable when the server started. It does not re-check the database on every request.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Backend | Node.js 22, Express 5, TypeScript, Mongoose 9 |
| Database | MongoDB 8 |
| Testing | Cypress 16 (end-to-end and component tests) |
| CI | GitHub Actions |

## Repository layout

The repository holds two separate apps, each with its own `package.json` and dependencies.

```text
.
├── .github/workflows/      CI: Cypress tests, and an Azure deploy that is not active yet
├── client/                 Next.js frontend
│   ├── src/app/            Pages and layout (App Router)
│   ├── src/components/     React components, e.g. BackendStatus
│   ├── src/lib/config.ts   Where the API address is read from
│   ├── cypress/            End-to-end and component tests
│   └── .env.example        Template for client/.env.local
├── server/                 Express API
│   ├── src/index.ts        Entry point: connects to MongoDB, then starts the server
│   ├── src/config/db.ts    MongoDB connection (Mongoose)
│   ├── src/models/         Mongoose models (User, not used yet)
│   └── .env.example        Template for server/.env
└── README.md
```

Run `npm` commands inside `client/` or `server/`, not at the repository root.

## Prerequisites

| Tool | Version | Check with |
|---|---|---|
| Git | any recent version | `git --version` |
| Node.js | 22 (the version CI uses) | `node -v` |
| npm | included with Node.js | `npm -v` |
| Docker | any recent version, to run MongoDB locally | `docker --version` |

You need a **MongoDB 8** database to run the API. The quickest way is the Docker container shown in the Quick start. If you already have MongoDB running another way, Docker is optional: the API only needs a connection string.

The commands in this README are written for a bash-style shell (Linux, macOS, or WSL on Windows).

## Quick start

These steps run everything on your machine. You will use two terminals, one for the API and one for the frontend.

### 1. Get the code

```bash
git clone https://github.com/zphyr01/base2.git
cd base2
```

### 2. Start MongoDB

```bash
docker run -d --name bit-mongo -p 127.0.0.1:27017:27017 -v bit-mongo-data:/data/db mongo:8
```

This starts MongoDB in the background, reachable only from your own machine, and keeps its data in a Docker volume. After a restart, bring it back with `docker start bit-mongo`.

### 3. Start the API (terminal 1)

```bash
cd server
cp .env.example .env
```

Open `server/.env` and set the database address:

```text
MONGO_URI=mongodb://127.0.0.1:27017
```

Then install and run:

```bash
npm ci
npm run dev
```

You should see `MongoDB connected successfully` and `Server is running on http://localhost:4000`.

### 4. Start the frontend (terminal 2)

```bash
cd client
cp .env.example .env.local
npm ci
npm run dev
```

The defaults in `client/.env.example` work as they are.

### 5. Check that it works

Open <http://localhost:3000>. The page should say **Backend says: ok**. You can also call the API directly:

```bash
curl http://localhost:4000/api/health
```

It should return `{"status":"ok","service":"bit-api"}`.

We use `npm ci` instead of `npm install`: it installs exactly what the lockfile specifies and never rewrites it. If npm prints a warning about blocked install scripts, or anything else goes wrong, see [docs/troubleshooting.md](docs/troubleshooting.md).

## Testing

The end-to-end tests drive a real browser against the running app, so start MongoDB, the API and the frontend first (see [Quick start](#quick-start)). Then, from `client/`:

```bash
npm run cy:run                # end-to-end tests, headless
npx cypress run --component   # component tests, headless
npm run cy:open               # either kind, in the interactive Cypress app
```

## Documentation

- [Roadmap](docs/roadmap.md): what is planned but not built yet
- [Configuration](docs/configuration.md): environment variables and npm scripts
- [CI/CD](docs/ci-cd.md): what the GitHub workflows do
- [Troubleshooting](docs/troubleshooting.md): fixes for problems we have run into

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT. See [LICENSE](LICENSE).
