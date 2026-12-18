# Codex Title & Sidebar Controls

## 1.3.1

- Renamed the extension in both editors, the layout command, the GitHub repository and the installers.
- Kept both extension IDs and all existing command IDs so upgrades preserve toolbar preferences.

## 1.3.0

- Added a separate desktop VS Code package with native search, settings and secondary sidebar commands.
- Kept the Antigravity extension ID and its two layout defaults.
- Removed direct database access, toolbar backups, global setting writes and startup activation. Use the editor’s own toolbar menu to hide the original open-only shortcut once if needed.
- Added a Command Palette shortcut to the editor action location setting.
- Added command dispatch, view state, packaging and icon tests.

## 1.2.0 · Local build

Added first-run setup for the Antigravity title bar and secondary sidebar. This older build modified a profile database preference. Prefer 1.3.1 for new installations.
