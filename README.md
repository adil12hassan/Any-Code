# Any-Code

**Your lightweight desktop development environment.**

Any-Code is a Windows desktop IDE being built from scratch with Tauri 2, React, TypeScript, and Vite. It is inspired by modern developer tools such as Visual Studio Code, with a focus on speed, simplicity, offline functionality, and a clean professional interface.

> **Project status:** Early development  
> Any-Code is a personal practice project and is not yet ready for daily development use. The desktop application scaffold is complete, and the IDE interface and features are being built step by step.

## Goals

Any-Code aims to provide:

- A fast and lightweight desktop coding experience
- A clean, compact, VS Code-inspired interface
- Multiple editor tabs with unsaved-file protection
- A collapsible and resizable file explorer
- Monaco Editor with offline syntax highlighting
- A bottom panel for terminal, problems, and output
- A command palette and practical keyboard shortcuts
- Language setup packs with clearly labelled mock installations
- A sandboxed preview for static HTML websites
- A customizable dark theme with persistent preferences
- A maintainable frontend architecture that can later connect to real native services

Features that depend on a future backend will use strongly typed mock services during frontend development. Mock functionality will always be labelled honestly and will not be presented as real system integration.

## Technology Stack

- **Desktop shell:** Tauri 2
- **Frontend:** React
- **Language:** TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS v4 *(planned for Phase 1)*
- **Code editor:** Monaco Editor *(planned for Phase 2)*
- **Native file access:** Tauri dialog and filesystem plugins *(planned for Phase 2)*
- **Platform:** Windows

## Prerequisites

Before running Any-Code locally, install:

- Node.js and npm
- Rust and Cargo
- The Tauri prerequisites for Windows, including Microsoft C++ Build Tools and WebView2

You can verify the main tools with:

```powershell
node --version
npm --version
rustc --version
cargo --version
```

## Getting Started

Clone the repository and install the frontend dependencies:

```powershell
git clone https://github.com/adil12hassan/Any-Code.git
cd any-code
npm install
```

Run the desktop application in development mode:

```powershell
npm run tauri dev
```

Run only the frontend development server:

```powershell
npm run dev
```

Verify the production frontend build:

```powershell
npm run build
```

Build the desktop application bundle:

```powershell
npm run tauri build
```

## Project Structure

```text
any-code/
├── public/          Static public assets
├── src/             React and TypeScript frontend
├── src-tauri/       Generated Tauri desktop shell
├── index.html       Frontend entry page
├── package.json     Project scripts and dependencies
├── tsconfig.json    TypeScript configuration
└── vite.config.ts   Vite configuration
```

As development progresses, the frontend will be organized into focused areas for layout, explorer, editor, panel, command palette, setup, status bar, hooks, services, libraries, and shared types.

## Development Principles

- Build step by step in approval-gated phases
- Keep the interface compact, fast, and professional
- Use strict TypeScript and avoid `any`
- Keep dependencies minimal and justified
- Separate UI components from business logic and services
- Use typed mock services where native functionality is not available yet
- Avoid fake features, fake settings, and misleading status information
- Support offline use wherever practical
- Run `npm run build` after each completed phase
- Commit each completed feature or step with a clear conventional commit message

## Roadmap

### Phase 1 - Application Layout

- Tailwind CSS v4 configuration
- Theme tokens
- Activity bar
- Collapsible and resizable sidebar
- Editor workspace shell
- Bottom panel shell
- Status bar

### Phase 2 - Editor and File Explorer

- Mock file-tree service
- Nested file explorer
- Multiple editor tabs
- Unsaved indicators and close confirmation
- Language detection
- Dockerfile detection
- x86 Assembly highlighting
- Offline Monaco workers

### Phase 3 - Panel, Commands, and Shortcuts

- Terminal, Problems, and Output panel mocks
- Command palette
- Keyboard shortcuts
- Mock Search, Source Control, and Run views

### Phase 4 - Setup, Settings, and Preview

- Language-pack setup screen
- Mock installation states and progress
- Settings and theme persistence
- Sandboxed static HTML website preview
- Final status-bar integration
- Final interface consistency pass

## Contributing

Any-Code is currently a personal learning project, but the codebase is being structured so new users and contributors can understand it easily.

Contribution guidelines will be available in `CONTRIBUTING.md`. Please follow the project principles above, keep changes focused, and make sure the production build passes before submitting a change.

## Security

Security guidance and vulnerability-reporting instructions will be available in `SECURITY.md`.

Please do not include passwords, tokens, private keys, or other secrets in issues, commits, screenshots, or pull requests.

## License

License terms will be defined in the `LICENSE` file as part of the project foundation.

## Author

Created by **Syed Adil Hassan** as a personal practice project to explore desktop application development, modern frontend architecture, and developer-tool design.