# Security policy

Please use [Report a vulnerability](https://github.com/nhtofa/codex-title-sidebar-controls/security/advisories/new) to report a suspected vulnerability privately. Do not post passwords, tokens, private chats, IDE databases or unredacted logs in a public issue.

Include your editor name and version, extension version, installer filename, expected behavior, observed behavior and minimal steps using a blank project. If you suspect a compromised release, include its SHA-256 hash and download URL.

## Scope

The [release review](docs/security-review.md) covers Codex Title & Sidebar Controls 1.3.1. Use the latest release. Older local builds used a different mechanism for hiding the original Codex button. The official Codex extension and editor are separate projects. Report issues in those components to their maintainers.

## Verify a download

Download a VSIX and `SHA256SUMS.txt` from the same [release](https://github.com/nhtofa/codex-title-sidebar-controls/releases/latest). In PowerShell, run the following from your downloads directory.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\codex-title-sidebar-controls-antigravity-1.3.1.vsix
Get-Content -LiteralPath .\SHA256SUMS.txt
```

Match the hash against the line for the exact file you downloaded. For VS Code, replace the filename with `codex-title-sidebar-controls-vscode-1.3.1.vsix`. Checksums detect a mismatched download. Someone with control of a release could replace both files, so check the repository owner and release tag as well.
