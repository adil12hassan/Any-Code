# Contributing to Any-Code

Thank you for your interest in contributing to Any-Code.

Any-Code is an early-development Windows desktop IDE and a personal practice project. Contributions, suggestions, bug reports, and documentation improvements are welcome, but the project direction and phase order are managed by the maintainer.

Please read this guide before opening an issue or pull request.

## Project Principles

Every contribution should support these principles:

- Keep Any-Code lightweight, fast, and professional.
- Build step by step in approval-gated phases.
- Use strict TypeScript and avoid `any`.
- Keep dependencies minimal and justified.
- Separate UI components, hooks, business logic, and services.
- Label mock functionality honestly.
- Do not present simulated features as real native integration.
- Protect unsaved user work from accidental data loss.
- Follow least-privilege security practices for Tauri capabilities.
- Run the production build before submitting changes.

## Prerequisites

Install the following before working on Any-Code:

- Node.js and npm
- Rust and Cargo
- Git
- The Tauri prerequisites for Windows, including Microsoft C++ Build Tools and WebView2

Verify the main tools:

```powershell
node --version
npm --version
rustc --version
cargo --version
git --version
```

## Local Setup

Clone the repository, install dependencies, and start the desktop application:

```powershell
git clone https://github.com/adil12hassan/Any-Code.git
cd any-code
npm install
npm run tauri dev
```

Run only the frontend development server when desktop functionality is not required:

```powershell
npm run dev
```

Verify the production frontend build:

```powershell
npm run build
```

## Development Workflow

1. Check existing issues and discussions before starting work.
2. For a large feature or architectural change, open an issue first and wait for maintainer approval.
3. Create a focused branch from `main`.
4. Make one clear change at a time.
5. Test the affected functionality manually.
6. Run `npm run build`.
7. Update documentation and `CHANGELOG.md` when the change affects users or contributors.
8. Open a pull request with a clear summary and testing notes.

Suggested branch names:

```text
feat/editor-tabs
fix/sidebar-resize
docs/contributing-guide
chore/update-dependencies
refactor/file-tree-service
```

## Coding Standards

### TypeScript

- Use strict TypeScript.
- Do not use `any`.
- Avoid unnecessary type assertions.
- Define reusable interfaces and types.
- Type component props, hook return values, and service responses.
- Handle `null` and `undefined` safely.
- Keep components small and focused.
- Separate presentation, state, business logic, and service access.

### React

- Prefer local component state when global state is unnecessary.
- Avoid unnecessary re-renders.
- Clean up event listeners, timers, and subscriptions.
- Use memoization only when it provides a clear benefit.
- Keep keyboard navigation and focus states accessible.
- Do not add large UI frameworks without maintainer approval.

### Styling

- Use Tailwind CSS utilities and centralized theme tokens.
- Keep the interface compact and desktop-focused.
- Avoid excessive rounded cards, bright gradients, oversized controls, and decorative clutter.
- Use consistent spacing, borders, hover states, and active states.
- Do not hardcode theme colors throughout components when a semantic token should be used.

### Services and Mock Features

Backend-dependent functionality must be placed behind typed service interfaces in `src/services/`.

Examples include:

- File-tree access
- Terminal execution
- Source control
- Run configurations
- Language-pack installation
- Output and problem reporting

Until a real native implementation exists:

- Use a typed mock implementation.
- Clearly label the feature as a mock where users can see it.
- Do not execute operating-system commands.
- Do not claim that files, packages, or system settings were really changed.
- Design the interface so the mock can later be replaced without rewriting UI components.

### Tauri and Native Code

Any-Code is frontend-focused during the current development phases.

- Do not add Rust backend features without maintainer approval.
- Do not add native Windows integrations without maintainer approval.
- Keep Tauri capabilities limited to the minimum required permissions.
- Never store secrets in frontend code.
- Website preview content must remain sandboxed and must not access Tauri internals.

### Dependencies

Before adding a dependency, confirm that:

- The functionality is not already available in the project.
- The package is maintained and appropriate for a desktop application.
- The package does not add unnecessary size or complexity.
- The reason for adding it is explained in the pull request.

## Commit Messages

Use clear conventional commit messages.

Examples:

```text
feat(editor): add multiple editor tabs
fix(explorer): preserve expanded folders after selection
docs: add Any-Code project foundation files
chore: scaffold Any-Code with Tauri 2 and React TypeScript
refactor(services): separate file tree contract from mock implementation
```

Keep each commit focused on one meaningful change. Do not combine unrelated features, formatting changes, and dependency updates in the same commit.

## Pull Request Checklist

Before opening a pull request, confirm that:

- [ ] The change is focused and clearly described.
- [ ] The implementation follows the approved project phase.
- [ ] Strict TypeScript rules are followed and no `any` was added.
- [ ] Mock functionality is clearly labelled.
- [ ] No secrets or private files were committed.
- [ ] `npm run build` passes.
- [ ] The desktop application was tested when the change affects runtime behavior.
- [ ] Documentation was updated where necessary.
- [ ] `CHANGELOG.md` was updated for user-visible changes.
- [ ] Screenshots or recordings are included for visible interface changes.

## Reporting Bugs

When reporting a bug, include:

- A clear title and description
- Steps to reproduce the problem
- Expected behavior
- Actual behavior
- Any-Code version or commit
- Windows version
- Relevant error messages or logs
- Screenshots when they help explain the issue

Remove passwords, tokens, private keys, personal files, and other sensitive information before posting.

## Suggesting Features

Feature suggestions should explain:

- The problem the feature solves
- The proposed user experience
- Why it belongs in Any-Code
- Whether it requires native/backend functionality
- Any simpler alternative that was considered

Features outside the current approved phase may be recorded for later instead of being implemented immediately.

## Security Issues

Do not report vulnerabilities publicly. Follow the private reporting process in [SECURITY.md](SECURITY.md).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Roadmap](docs/ROADMAP.md)
- [API Freeze Policy](API_FREEZE.md)

## Contributing 

All contributors are expected to follow the [Code of Conduct](CONTRIBUTING.md).

Thank you for helping improve Any-Code.