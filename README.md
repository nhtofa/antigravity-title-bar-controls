# Antigravity Title Bar Controls 1.2.0

This local extension is for Antigravity IDE on Windows. It targets the 1.107 workbench used by Antigravity IDE 2.10.0. It requires the official OpenAI Codex extension (openai.chatgpt). If the IDE cannot resolve that dependency automatically, install Codex first. No OpenAI executable, credentials or personal configuration are included.

## Install

1. In Extensions, use the three-dot menu and choose **Install from VSIX…**. Select **combined-controls-1.2.0.vsix**.
2. Let the extension activate. If it reports that the old open-only button was hidden, fully quit all Antigravity IDE windows and reopen the IDE once. A window reload may keep the old toolbar cached.
3. Open a file. Click the Codex logo to open Codex and again to hide it. Open the secondary sidebar to see the native Codex icon at the top. Both states of the title button use the same Codex artwork.

## Layout and recovery

The extension provides defaults for editor actions in the title bar and secondary sidebar icons at the top. It leaves your explicit settings in place unless you accept the prompt or run **Antigravity Controls: Apply Codex Layout** from the Command Palette. Workspace settings take priority. A manually unpinned Codex view can be re-enabled by right-clicking the secondary sidebar tab strip.

Antigravity has no public setting to hide only the native open-only button. On first use, the extension adds only chatgpt.openSidebar to the EditorTitle hidden list in the current local profile's menu.hiddenCommands preference using the bundled Node SQLite API. It saves a copy of that preference under this extension's global storage before making a change. It leaves unrelated hidden items alone. If the storage format is unsupported, use the title-bar context menu to hide the original Open Codex Sidebar button. The OpenAI extension and IDE installation files remain unchanged.

Before uninstalling, run **Antigravity Controls: Restore Before Uninstall**. This restores changes owned by this version while preserving other toolbar choices. Then uninstall and fully restart Antigravity IDE. A button hidden before installation remains hidden unless you re-enable it through the title-bar context menu. Run **Apply Codex Layout** to use the extension again after a restore.

The title controls require an active editor. Antigravity can move excess actions into the overflow menu in narrow windows. The secondary sidebar icon is supplied by Codex itself. An updated Antigravity or Codex build may change the available commands or view IDs.
