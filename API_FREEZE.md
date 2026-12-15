# API Freeze Policy

This document defines how Any-Code protects stable internal contracts from accidental or uncontrolled changes.

Any-Code does not yet provide a public API. This policy applies to internal contracts that multiple parts of the application depend on.

## Purpose

The API freeze process ensures that:

- Components can rely on stable service interfaces.
- Mock implementations can later be replaced with real native implementations.
- Commands, shortcuts, settings, and themes remain predictable.
- Breaking changes are deliberate, reviewed, documented, and tested.
- Contributors do not silently change shared contracts while implementing unrelated features.

## Contracts Covered

Once approved and marked as frozen, this policy covers:

- Service interfaces in `src/services/`
- Shared editor, file, command, and settings types
- Command IDs
- Keyboard shortcut IDs and default bindings
- Settings keys and their value types
- Theme token names
- Persisted preference formats
- Future Tauri command names and request/response shapes
- Future plugin or extension interfaces, if they are introduced

## Current Frozen Contracts

No Any-Code contracts are frozen yet.

Contracts will be added to this section only after they have been implemented, reviewed, and explicitly approved by the maintainer.

| Contract | Location | Frozen Since | Notes |
| --- | --- | --- | --- |
| None yet | - | - | Foundation phase |

## Freeze Process

A contract becomes frozen when:

1. Its interface and behavior are implemented.
2. Its consumers are identified.
3. Error, loading, empty, and cancellation behavior are defined where relevant.
4. The maintainer explicitly approves freezing it.
5. The contract is added to the table above.
6. The change is recorded in `CHANGELOG.md`.

Creating a file or interface does not automatically freeze it.

## Allowed Changes

The following changes normally do not break a frozen contract:

- Fixing an implementation bug without changing the interface
- Improving performance without changing behavior
- Adding optional fields with safe defaults
- Adding a new command without changing existing command IDs
- Adding a new settings key without changing existing keys
- Improving documentation or error messages without changing error codes or behavior

## Breaking Changes

The following are breaking changes:

- Removing or renaming a service method
- Removing or renaming a required field
- Changing a field type or meaning
- Changing a command ID
- Changing a settings key or persisted format without migration
- Renaming or removing a theme token
- Changing default shortcut behavior in a way that breaks documented workflows
- Changing error behavior that components depend on
- Replacing a mock with a native implementation that changes the agreed contract

Breaking changes require maintainer approval before implementation.

## Breaking-Change Process

A proposed breaking change must document:

1. The contract being changed.
2. Why the current contract is insufficient.
3. The proposed replacement.
4. Every affected component, service, test, and document.
5. Migration steps for persisted settings or data.
6. Backward-compatibility or deprecation plans.
7. Testing required to verify the change.

When approved, the breaking change should be implemented as one focused change that updates:

- The contract
- Every consumer
- Mock and real implementations
- Documentation
- `CHANGELOG.md`
- This freeze table, when applicable

Do not leave the application in a partially migrated state.

## Deprecation

When practical, an old contract should be deprecated before removal.

A deprecation should include:

- The replacement contract
- The reason for deprecation
- The planned removal phase or version
- Migration guidance for contributors

Deprecated contracts must not be used for new features.

## Exceptions

A frozen contract may be changed without the normal waiting period when required to:

- Fix a serious security vulnerability
- Prevent data loss
- Correct a contract that cannot work as documented
- Comply with a critical platform or dependency change

Emergency changes must still be documented in `CHANGELOG.md` and explained in the commit or pull request.

## Contributor Rule

If a change touches a frozen contract, stop and identify the impact before continuing. Do not silently rename, remove, or reinterpret shared interfaces, IDs, keys, or tokens.