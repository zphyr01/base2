# Troubleshooting

Problems we have actually run into, with their fixes.

## The page says "Could not reach the backend"

Check in this order:

1. Is the API running? `curl http://localhost:4000/api/health` should return `{"status":"ok","service":"bit-api"}`.
2. Does the frontend point at the right address? `NEXT_PUBLIC_API_URL` is read when the dev server starts, so restart `npm run dev` after changing `client/.env.local`. The Network tab in your browser's developer tools shows the address the page actually called.
3. Does `CLIENT_URL` in `server/.env` exactly match the frontend's address (by default `http://localhost:3000`)? The API's CORS settings allow only that origin.

## The API exits when it starts

- `MONGO_URI is not defined in environment variables`: `server/.env` is missing or has no `MONGO_URI`. Copy `.env.example` and set it (see the Quick start in the README).
- `MongoDB connection failed`: MongoDB is not reachable at that address. Check that the container is running with `docker ps`.

## `docker ps` shows nothing after a reboot

Containers stop when the machine restarts. `docker ps -a` lists stopped ones, and `docker start bit-mongo` starts it again. To have Docker start it automatically: `docker update --restart unless-stopped bit-mongo`.

If the container does not exist at all, run the `docker run` command from the Quick start again. The data volume `bit-mongo-data` is reused.

## `permission denied` on `/var/run/docker.sock` (Linux)

Your session does not have the `docker` group yet. Run `sudo usermod -aG docker $USER`, then log out and back in (a reboot works too). For a single terminal, `newgrp docker` applies it immediately. `id -nG` lists your session's groups. Members of the `docker` group effectively have root access on that machine.

## npm warns that install scripts were blocked

Newer npm versions block dependencies' install scripts unless you approve them. `npm install-scripts ls` lists the blocked ones, and `npm install-scripts approve <package>` allows one.

In `client/`, Cypress's script is already approved in `package.json` (`allowScripts`). If Cypress says its binary is missing, run `npx cypress install`, then `npx cypress verify`.

In `server/`, npm may warn about `esbuild`. The dev server has run fine without approving it.

## `git status` shows many changed files after copying the project from Windows

Windows line endings (CRLF) make every line look changed, and diffs show `^M` at the end of lines. `git diff --ignore-cr-at-eol --stat` lists only the files with real changes. On Linux or macOS, `git config core.autocrlf input` stops new line-ending changes from being committed. A file that differs only by line endings can be reset with `git restore <file>`, but check with the command above first, because `git restore` discards real changes too.
