# Release notes

## 1.5.1

- Refresh the verified Web Component lockfile resolution to 1.22.0, with the existing `^1.21.1` runtime dependency range unchanged.
- Update the build and development tooling, including esbuild, Site Builder, TypeScript ESLint, Jest-related dependencies, and security patches for minimatch and cross-spawn.
- Resolve development dependency vulnerabilities in parse5, semver and ws using Jest’s supported jsdom extension and the existing maintained jsdom version.
- Refine the canonical documentation link labels in the AI reference.
- No router runtime API or source changes.

## 1.5.0

- Ship a dedicated offline agent skill, API reference, and runnable examples at `skills/beforesemicolon-router/SKILL.md`.
- Add version-specific agent references in `ai/index.json`, including the exact package specifiers and tested browser setup.
- Keep the same runtime entry points and Web Component dependency range as 1.4.1.
- No new runtime dependencies. The AI reference does not enter either JavaScript bundle.
