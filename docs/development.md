# Build and test Codex Title & Sidebar Controls

Both builds display **Codex Title & Sidebar Controls**. The package IDs stay stable across the rename. The Antigravity build keeps the existing local extension ID. The VS Code build uses a separate name and maps the gear, search and right pane to VS Code commands. Choose the package that matches your editor.

## Requirements

Use Node.js 22.22 or later with npm and Python 3.10 or later. The tested environment used Node.js 25.6.1. Packaging uses the local, locked copy of VSCE. No publishing credentials are needed to build or test.

```sh
npm ci --ignore-scripts
npm test
npm audit
npm audit signatures
npm run package:antigravity
npm run package:vscode -- nhtofa
python scripts/verify.py nhtofa
```

The last two commands use the release candidate publisher ID. For a different publisher, replace it in both commands with the ID you control. A manifest value does not grant publishing rights.

The build stages a fixed set of files in a temporary directory and writes both installers to `dist/`. Verification checks exact archive paths, limits, entry points, allowed dependencies and assets, then generates `dist/SHA256SUMS.txt`. ZIP timestamps may change between builds. Compare checksums with the exact release assets.

## Editor checks

Use separate clean profiles. Install the official Codex extension, install the matching VSIX, then open a file.

1. Confirm the seven toolbar controls are available. Check the overflow menu in narrow windows.
2. With Explorer active, click **Show Codex Sidebar**. Check that Codex appears.
3. Give focus back to the editor. The same icon should offer **Hide Codex Sidebar**. Click it and confirm the Codex pane disappears.
4. Repeat in both themes and with the primary sidebar and bottom panel open and closed.
5. Explicitly change Editor Actions Location. Confirm that the extension respects that choice. Reset the setting and confirm the controls return.
6. Disable the extension and confirm its configuration defaults disappear. The editor retains toolbar preferences you set manually.

## Release checks

Scan all reachable commits and extracted packages with a secret scanner. Never put a Marketplace token in a manifest, shell argument, source file or README. Use the publisher account’s authenticated session for publishing. Keep Antigravity distribution on GitHub.
