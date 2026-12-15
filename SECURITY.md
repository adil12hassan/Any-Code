# Security Policy

Any-Code is an early-development desktop IDE and a personal practice project. Security is treated as a core design requirement, even while the application is still being built.

## Supported Versions

Any-Code does not have a stable public release yet.

| Version | Supported |
| --- | --- |
| Latest commit on `main` | Yes |
| Older commits | No |
| Pre-release or experimental builds | No |

Security fixes will be applied to the latest development version on the `main` branch.

## Reporting a Vulnerability

Please do **not** report security vulnerabilities through a public GitHub issue, discussion, commit, screenshot, or pull request.

Use GitHub's private vulnerability reporting for this repository if it is available:

1. Open the repository on GitHub.
2. Go to the **Security** tab.
3. Select **Report a vulnerability**.
4. Provide the details privately through that form.

If private vulnerability reporting is not available, contact the maintainer privately through the GitHub profile below and ask for a secure reporting channel. Do not include exploit details in the first public message.

- Maintainer: [Adil12Hassan](https://github.com/Adil12Hassan)

### What to Include

A useful private report should include:

- A clear description of the vulnerability
- The affected file, feature, or component
- Steps required to reproduce the issue
- The version or commit where the issue was found
- The possible security impact
- A proof of concept, if one can be shared safely
- Any suggested fix or mitigation

### What Not to Include

Never include real secrets in a vulnerability report, including:

- Passwords
- API keys
- Access tokens
- Private keys
- Session cookies
- Personal files
- Private source code that is not required to explain the issue

Use test data and remove sensitive information from logs and screenshots before sharing them.

## Response Process

Any-Code is maintained as a personal project, so response times may vary and no fixed security-response timeline is guaranteed.

When a valid vulnerability is reported, the maintainer will aim to:

1. Review and confirm the issue.
2. Assess its severity and affected versions.
3. Develop and test a fix.
4. Commit the fix to the `main` branch.
5. Publish a security note or changelog entry when appropriate.

Please allow reasonable time for investigation and remediation before publicly disclosing the vulnerability.

## Security Principles

Any-Code follows these principles during development:

- **Least privilege:** Tauri capabilities and filesystem access should be limited to what the application genuinely needs.
- **User-controlled file access:** Files should be opened or saved only through explicit user action.
- **No frontend secrets:** Passwords, tokens, private keys, and other secrets must never be stored in frontend source code.
- **Sandboxed preview:** Static HTML preview content must run in a restricted sandbox and must not access Tauri internals or privileged APIs.
- **No arbitrary command execution:** Mock terminal, run, setup, and source-control features must not execute operating-system commands.
- **Honest mock functionality:** Simulated features must be clearly identified and must not appear to perform real privileged actions.
- **Input validation:** File paths, file types, settings, commands, and user-provided content should be validated before use.
- **Minimal dependencies:** New dependencies should be necessary, maintained, and reviewed before being added.
- **Safe defaults:** New features should begin with the most restrictive practical permissions and expand only when required.
- **No silent data loss:** Unsaved editor content should be protected with clear warnings before destructive actions.

## Dependency Security

Dependencies should be reviewed and updated regularly. Contributors should avoid adding packages that are unmaintained, excessively large, or unnecessary for the feature being implemented.

If a dependency vulnerability affects Any-Code, it should be reported through the private process above when public disclosure could put users at risk.

## Scope

This policy covers security issues in:

- The Any-Code frontend
- The generated Tauri desktop shell configuration
- Project build and release configuration
- Official Any-Code documentation and repository automation

Issues in third-party tools, libraries, operating systems, or external services should normally be reported to their respective maintainers. If such an issue directly affects Any-Code, a private report is still welcome.

## Safe Use During Development

Because Any-Code is still in early development:

- Do not rely on it as your only editor for important work.
- Keep backups of important files.
- Avoid opening untrusted projects or HTML files until the relevant sandboxing and file-access protections are complete.
- Review changes before committing them to your own repositories.

Thank you for helping keep Any-Code secure.