# Roadmap

Everything on this page is **planned, not built**. It records where Bit is heading, and the order may change. For what works today, see the Status section of the [README](../README.md).

## Infrastructure

- **Docker.** Containerize the client and the server, each in its own container, so the whole stack runs the same way on every machine and in the cloud.
- **Azure deployment.** The current plan is Azure Static Web Apps for the frontend, Azure App Service for the API, and a managed MongoDB-compatible database. A deploy workflow for the API exists (`.github/workflows/azure-server.yml`), but it is not active yet. See [CI/CD](ci-cd.md).
- **API documentation.** Describe the API with Swagger (OpenAPI).

## Product

Version 1 focuses on content and learning paths. Interactive tools come after that.

- **Content and learning paths.** Documentation, textbooks and PDFs on low-level programming, gathered into clear learning paths. The material will come from a mix of linking out, hosting openly licensed content and writing original content.
- **Practice lab.** An online compiler and sandbox in the browser for low-level practice.
- **Visual, step-through tools.** Interactive visualizations, starting with a logic gate simulator, aimed at making ideas easier to understand and remember.
- **Spaced review and quizzes.**
- **Progress tracking.** Progress, bookmarks and notes.
- **Project milestones.**
- **Community center.**
- **Lesson recommendations.** AI-driven suggestions for what to learn next, once the basics work.
