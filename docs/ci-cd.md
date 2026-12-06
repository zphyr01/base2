# CI/CD

Two GitHub Actions workflows live in `.github/workflows/`.

## Cypress E2E Tests (`cypress.yml`)

Runs on every push to `main` and on every pull request that targets `main`. It rebuilds the whole stack from scratch on a clean machine:

1. Starts a MongoDB 8 container (a GitHub Actions service container).
2. Installs Node.js 22, then installs, type-checks and builds the API.
3. Starts the API and waits until `/api/health` answers. If it never does, the step prints the server log and fails.
4. Builds and starts the frontend, then runs the Cypress end-to-end tests.
5. On failure, uploads the Cypress screenshots as a build artifact.

Only the end-to-end tests run in CI. The component tests run locally.

Keep `cypress-io/github-action` on v7 or later. Version 6 stopped working when GitHub's runners updated Node, and its wait step failed with `Socket closed before the connection was established`.

## Azure deploy (`azure-server.yml`)

Runs on pushes to `main` that change files under `server/`. It builds the API with Node.js 22, removes the development dependencies and deploys with `azure/webapps-deploy`.

**It is not active yet.** The `app-name` is still the placeholder `your-azure-app-name`, and the `AZURE_WEBAPP_PUBLISH_PROFILE` secret does not exist, so the run fails at the deploy step. Until Azure is set up, a red mark on this workflow after a change under `server/` is expected. You can disable it from the repository's Actions tab. The frontend is not deployed by any workflow yet.
