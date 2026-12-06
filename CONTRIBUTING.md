# Contributing to Bit

Thanks for helping. Please get the project running first by following the Quick start in the [README](README.md).

## Branches

Create a branch from an up-to-date `main`, named with a type prefix and a short description in lowercase with hyphens:

```text
feat/api-url-env
fix/health-check-timeout
docs/contributor-readme
```

Common prefixes: `feat`, `fix`, `docs`, `test`, `ci`, `build`, `chore`, `refactor`.

## Commits

Write commit messages as `type(scope): short description`, using the same types as the branch prefixes. The scope is the part of the project you changed, such as `client`, `server`, `ci` or `readme`. For example:

```text
feat(client): read the API URL from NEXT_PUBLIC_API_URL
fix(server): pass model name and schema as separate arguments
ci(cypress): upgrade cypress-io/github-action to v7
```

Keep each commit about one idea.

## Pull requests

1. Open the pull request against `main` and explain what changed and why.
2. Keep it focused on one change. Smaller pull requests are easier to review.
3. The **Cypress E2E Tests** check must pass before merging. It runs automatically on every pull request.

Before you push, run what CI runs:

```bash
# in server/
npm run typecheck
npm run build

# in client/, with MongoDB, the API and the frontend running
npm run cy:run
```

## Working conventions

- **Match the style of the file you are editing**, and do not reformat lines you are not changing. Unrelated whitespace changes make a diff hard to review.
- **Never commit secrets.** `.env` and `.env.local` files are ignored by Git. Only the `.env.example` templates are committed.
- **Use `npm ci`** to install dependencies. If you change a dependency, commit the updated `package.json` and `package-lock.json` together.
