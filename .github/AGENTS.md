# Agents & Model Availability

This file documents which AI agents and models are considered "enabled" for teams working with this repository. This is a documentation-only record — it does not (and must not) store credentials or programmatic access tokens.

Current status
- **Claude Haiku 4.5** — Enabled for all clients (documentation-only).

Notes and safe practices
- Do not store API keys or credentials in the repo. Use your organization's secrets manager (GitHub Actions Secrets, Azure Key Vault, etc.) for service accounts.
- If you want automated checks or CI integrations that call Claude Haiku 4.5, add a private onboarding doc that lists required environment variables and the CI step that consumes them.

Example (CI note)
 - Set `CLAUDE_API_KEY` in the CI provider's secret store.
 - In CI, call your agent runner with `--model claude-haiku-4.5` or the provider-specific flag used by your runner.

If you want me to add an example CI job or a private onboarding doc template (kept outside the repo), tell me which CI system you use and I will scaffold it.
