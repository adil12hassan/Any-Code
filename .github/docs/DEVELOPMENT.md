# Any-Code Development Guide

This guide explains how to set up, run, verify, and contribute to Any-Code during development.

## Prerequisites

Install:

- Node.js and npm
- Rust and Cargo
- Git
- Microsoft C++ Build Tools
- WebView2
- The remaining Tauri prerequisites for Windows

Verify the main tools:

```powershell
node --version
npm --version
rustc --version
cargo --version
git --version
```

## Clone and Install

```powershell
git clone <repository-url>
cd any-code
npm install
```

## Run the Desktop Application

```powershell
npm run tauri dev
```

Use this mode when testing the real desktop window, Tauri configuration, file dialogs, filesystem access, or other native behavior.

The first run may take longer because the generated Tauri shell must compile.

## Run the Frontend Only

```powershell
npm run dev
```

Use this mode for quick interface work that does not require the desktop shell.

Frontend-only mode must not be used to claim that native functionality works.

## Verify the Build

Run the production frontend build after each completed phase and before opening a pull request:

```powershell
npm run build
```

Do not hide TypeScript or Vite errors by disabling checks. Fix the cause or report the blocker clearly.

## Build the Desktop Bundle

```powershell
npm run tauri build
```

Use this when verifying production packaging. A successful frontend build does not by itself prove that the desktop bundle works.

## Development Phases

Any-Code is developed in approval-gated phases:

1. **Phase 1:** Tailwind CSS, theme tokens, and application layout
2. **Phase 2:** Editor tabs, mock file explorer, language detection, and offline Monaco
3. **Phase 3:** Bottom panel, command palette, shortcuts, and mock Search/Source Control/Run views
4. **Phase 4:** Language setup, settings, theme persistence, static HTML preview, and final status bar

Do not begin the next phase until the current phase has been reviewed and approved.

## Branch Workflow

Create a focused branch from `main`:

```powershell
git switch main
git pull
git switch -c feat/editor-tabs
```

Suggested branch prefixes:

- `feat/` for new features
- `fix/` for bug fixes
- `docs/` for documentation
- `chore/` for maintenance
- `refactor/` for behavior-preserving restructuring
- `test/` for test-only work

## Commit Workflow

Keep commits meaningful and clean.

- Complete one logical step before committing.
- Do not commit empty placeholder files as finished work.
- Do not combine unrelated features and formatting changes.
- Use conventional commit messages.
- Check `git status` before staging.
- Stage only files belonging to the current step.

Examples:

```text
chore: scaffold Any-Code with Tauri 2 and React TypeScript
docs: add Any-Code project foundation files
feat(layout): add activity bar and resizable sidebar
fix(editor): confirm before closing unsaved tabs
```

## Coding Rules

- Use strict TypeScript.
- Do not use `any`.
- Keep components small and focused.
- Separate UI, hooks, services, library code, and shared types.
- Use typed mock services for unavailable native functionality.
- Label mock behavior honestly.
- Keep dependencies minimal.
- Clean up event listeners and subscriptions.
- Preserve keyboard accessibility and visible focus states.
- Use centralized theme tokens instead of repeated hardcoded colors.

See [CONTRIBUTING.md](../CONTRIBUTING.md) for the full contribution rules.

## Manual Testing Checklist

Before completing a phase, verify the behavior introduced in that phase.

Depending on the phase, this may include:

- Application window opens correctly
- Layout resizes without overlap
- Sidebar collapses and resizes
- Tabs open, switch, and close correctly
- Unsaved indicators appear and clear correctly
- Modified tabs request confirmation before closing
- Language detection works for supported files
- Dockerfile is detected by filename
- Assembly highlighting works
- Monaco loads offline
- Bottom panel resizes and switches tabs
- Command palette filters and executes commands
- Keyboard shortcuts do not conflict with Monaco
- Theme preference persists after restart
- Static HTML preview remains sandboxed
- Status bar updates language and cursor position

Record what was actually tested. Do not claim a feature works only because its code was written.

## Troubleshooting

### `npm` or `node` is not recognized

Install Node.js, reopen PowerShell, and verify:

```powershell
node --version
npm --version
```

### `rustc` or `cargo` is not recognized

Install Rust through Rustup, reopen PowerShell, and verify:

```powershell
rustc --version
cargo --version
```

### Tauri fails to compile on Windows

Confirm that Microsoft C++ Build Tools and WebView2 are installed. Then retry:

```powershell
npm run tauri dev
```

Copy the first complete error message when asking for help. Do not remove useful context from the error.

### Frontend dependencies appear corrupted

Remove `node_modules`, reinstall dependencies, and rebuild:

```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run build
```

Do not delete source files or the generated `src-tauri` folder while troubleshooting dependency problems.

### The development port is already in use

Stop the other development server or close the terminal running it, then start Any-Code again.

## Security Reminders

- Never commit passwords, tokens, private keys, or `.env` secrets.
- Do not broaden Tauri permissions without review.
- Do not execute shell commands from mock features.
- Do not expose Tauri APIs to website-preview content.
- Report vulnerabilities privately through [SECURITY.md](../SECURITY.md).