# Any-Code Architecture

This document describes the current Any-Code foundation and the planned frontend architecture.

Any-Code is in early development. Items marked **planned** are design decisions for upcoming phases and are not implemented yet.

## Current Foundation

The project currently contains:

- A Tauri 2 desktop application scaffold
- A React and TypeScript frontend
- Vite build tooling
- Professional root documentation
- Security, contribution, licensing, changelog, API freeze, and conduct policies

The IDE interface, editor tabs, file explorer, Monaco integration, command palette, setup screen, and website preview are planned for later phases.

## Technology Stack

| Area | Technology | Status |
| --- | --- | --- |
| Desktop shell | Tauri 2 | Scaffolded |
| Frontend | React | Scaffolded |
| Language | TypeScript | Scaffolded |
| Build tool | Vite | Scaffolded |
| Styling | Tailwind CSS v4 | Planned for Phase 1 |
| Editor | Monaco Editor | Planned for Phase 2 |
| File dialogs | Tauri dialog plugin | Planned for Phase 2 |
| Filesystem access | Tauri filesystem plugin | Planned for Phase 2 |
| Platform | Windows | Target platform |

## Architectural Goals

Any-Code should be:

- Lightweight and fast
- Simple to understand and maintain
- Usable offline wherever practical
- Honest about mock versus real functionality
- Safe for unsaved user work
- Structured so mock services can later be replaced with native implementations
- Free from unnecessary dependencies and complicated abstractions

## Planned Frontend Structure

```text
src/
├── components/
│   ├── layout/      Application layout, activity bar, sidebar, toolbar
│   ├── explorer/    File explorer and file tree
│   ├── editor/      Monaco editor, tabs, welcome screen, preview
│   ├── panel/       Terminal, Problems, and Output panel
│   ├── palette/     Command palette
│   ├── setup/       Language-pack setup interface
│   ├── status/      Status bar
│   └── common/      Shared controls, tooltips, and dialogs
├── hooks/           Reusable React hooks
├── services/        Typed service contracts and mock implementations
├── lib/             Language detection, shortcuts, workers, and utilities
├── types/           Shared TypeScript types
├── App.tsx          Application composition
├── main.tsx         Frontend entry point
└── index.css        Tailwind entry and theme tokens
```

Folders and files should be created when their phase begins. Empty placeholder files should not be committed as completed features.

## Layer Responsibilities

### Components

Components are responsible for:

- Rendering the interface
- Handling user interaction
- Displaying loading, empty, error, and success states
- Calling hooks or services through typed interfaces

Components should not contain large amounts of business logic or directly depend on mock data structures.

### Hooks

Hooks coordinate reusable frontend behavior, such as:

- Editor-tab state
- Keyboard shortcuts
- Resizable panels
- Theme preference
- File-opening and saving workflows

Hooks should expose clear typed interfaces and clean up listeners or subscriptions.

### Services

Services define the boundary between the UI and functionality that may later require native access.

Planned services include:

- File-tree service
- Terminal service
- Output service
- Source-control service
- Run service
- Language-setup service
- Command service

During frontend development, backend-dependent services will use typed mock implementations. The UI should depend on the service contract, not on mock implementation details.

### Library Code

Library modules contain framework-independent helpers, such as:

- Language detection
- x86 Assembly language registration
- Monaco worker configuration
- Shortcut definitions
- Small shared utilities

### Types

Shared types define editor files, file-tree entries, commands, service responses, settings, and other contracts used across multiple modules.

## State Management

Any-Code should begin with React state and focused hooks.

- Use local state for component-specific behavior.
- Lift state only when multiple components need it.
- Avoid a global state library unless complexity clearly requires one.
- Persist only appropriate preferences, such as theme, sidebar width, and panel visibility.
- Never persist secrets in browser storage.

## Editor Architecture

The planned editor system will support:

- Multiple open files
- Active-tab tracking
- Original and current content comparison
- Unsaved indicators
- Confirmation before closing modified files
- Language detection by extension and special filename
- Dockerfile detection by filename
- Custom x86 Assembly highlighting
- Locally bundled Monaco workers for offline use

Editor content must not be lost accidentally when switching tabs or closing files.

## Theme Architecture

Theme colors should be defined through centralized semantic tokens rather than repeated hardcoded values.

The same theme should apply consistently to:

- Activity bar
- Sidebar
- Editor tabs
- Monaco Editor
- Bottom panel
- Command palette
- Status bar
- Dialogs and menus

Theme preference may be stored in `localStorage`.

## Website Preview Architecture

The planned website preview is for static HTML only.

Requirements:

- Run preview content in a sandboxed iframe.
- Do not expose Tauri internals or privileged APIs to preview content.
- Do not start a development server.
- Do not execute shell commands.
- Clearly distinguish static preview from a full browser or framework runtime.
- Update the preview when the active HTML content changes.

## Security Boundaries

- Tauri capabilities should follow least privilege.
- File access should require explicit user action.
- Mock terminal, run, setup, and source-control features must not execute operating-system commands.
- Secrets must never be stored in frontend source code.
- User-provided paths, settings, and content should be validated.
- Preview content must remain isolated from privileged application APIs.
- New native permissions require maintainer review.

See [SECURITY.md](../SECURITY.md) for the full security policy.

## API Stability

Shared service interfaces, command IDs, shortcut IDs, settings keys, theme tokens, and persisted formats may become frozen contracts after implementation and maintainer approval.

See [API_FREEZE.md](../API_FREEZE.md) for the change process.

## Future Native Integration

Real native functionality may replace mock services in a later development stage. That work must preserve approved service contracts where practical and must be introduced deliberately, with security review and updated documentation.

No Rust backend feature should be added silently as part of an unrelated frontend change.