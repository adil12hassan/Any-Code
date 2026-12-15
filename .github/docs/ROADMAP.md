# Any-Code Roadmap

Any-Code is a personal practice project being built step by step to a premium, professional standard.

This roadmap describes planned work. A feature is not complete until it is implemented, tested, documented where necessary, and committed.

## Foundation

- [x] Create the Tauri 2, React, TypeScript, and Vite scaffold
- [x] Add professional root documentation
- [x] Add security and contribution policies
- [x] Add MIT License
- [x] Add changelog and API freeze policy
- [x] Add Code of Conduct
- [x] Add EditorConfig and Git attributes
- [ ] Add architecture, development, and roadmap documentation
- [ ] Add GitHub issue and pull request templates
- [ ] Connect and verify the GitHub remote
- [ ] Push the foundation commits

## Phase 1 - Tailwind CSS and Application Layout

- [ ] Install and configure Tailwind CSS v4
- [ ] Add centralized theme tokens
- [ ] Replace scaffold styling
- [ ] Build the main application layout
- [ ] Add the activity bar
- [ ] Add the collapsible sidebar shell
- [ ] Add sidebar resizing
- [ ] Add the editor workspace shell
- [ ] Add the bottom panel shell
- [ ] Add the status bar shell
- [ ] Verify responsive desktop resizing
- [ ] Run `npm run build`
- [ ] Review and approve Phase 1 before continuing

## Phase 2 - Editor Tabs and File Explorer

- [ ] Add typed file-tree service and mock implementation
- [ ] Build nested file explorer
- [ ] Add folder expand/collapse behavior
- [ ] Add file icons and selected-file highlighting
- [ ] Add multiple editor tabs
- [ ] Preserve content while switching tabs
- [ ] Add unsaved indicators
- [ ] Confirm before closing modified tabs
- [ ] Integrate file opening and saving
- [ ] Add language detection
- [ ] Add Dockerfile filename detection
- [ ] Add x86 Assembly highlighting
- [ ] Bundle Monaco workers for offline use
- [ ] Run `npm run build`
- [ ] Review and approve Phase 2 before continuing

## Phase 3 - Bottom Panel, Commands, and Shortcuts

- [ ] Make the bottom panel resizable and collapsible
- [ ] Add mock Terminal
- [ ] Add mock Problems view
- [ ] Add mock Output view
- [ ] Add centralized command registry
- [ ] Add command palette
- [ ] Add keyboard navigation for the palette
- [ ] Add global keyboard shortcuts
- [ ] Add mock Search view
- [ ] Add mock Source Control view
- [ ] Add mock Run view
- [ ] Verify shortcuts do not conflict with Monaco
- [ ] Run `npm run build`
- [ ] Review and approve Phase 3 before continuing

## Phase 4 - Setup, Settings, and Website Preview

- [ ] Add language-pack setup screen
- [ ] Add mock installation states and progress
- [ ] Add mock uninstall behavior
- [ ] Add settings interface
- [ ] Add theme switching
- [ ] Persist theme and layout preferences
- [ ] Add sandboxed static HTML preview
- [ ] Add editor/preview split resizing
- [ ] Add preview refresh
- [ ] Complete status-bar language and cursor updates
- [ ] Perform final interface consistency pass
- [ ] Run `npm run build`
- [ ] Review and approve Phase 4 before continuing

## Future Possibilities

The following are not part of the current four phases and require a separate decision before development:

- Real terminal process execution
- Real Git integration
- Real language-server installation
- Extension or plugin system
- Integrated debugging
- Remote development
- Collaborative editing
- Cloud synchronization
- Public release packaging and automatic updates

Future work must not be presented as available until it is implemented and verified.

## Release Readiness

Any-Code should not be described as ready for daily development use until:

- File opening and saving are reliable
- Unsaved work is protected
- Monaco works offline in the production build
- The desktop bundle builds successfully
- Security boundaries have been reviewed
- Known mock features are clearly labelled
- Installation and usage documentation is complete
- A versioned release and changelog entry are prepared