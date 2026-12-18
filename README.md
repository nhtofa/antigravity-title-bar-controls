<p align="center">
  <img src="docs/overview.png" width="100%" alt="Codex Title &amp; Sidebar Controls illustration showing the Codex toggle beside layout, pane, search and settings buttons">
</p>

<p align="center">
  <a href="https://github.com/nhtofa/codex-title-sidebar-controls/releases/latest"><strong>↓ Download installers</strong></a> &nbsp;·&nbsp;
  <a href="#install">Install</a> &nbsp;·&nbsp;
  <a href="#controls">Controls</a> &nbsp;·&nbsp;
  <a href="#troubleshooting">Troubleshooting</a> &nbsp;·&nbsp;
  <a href="SECURITY.md">Security</a>
</p>

# Codex Title & Sidebar Controls

Keep Codex within reach while you edit. Click the title-bar icon to open Codex, then click it again to hide the pane and reclaim your editor space. The icon stays the same in both states. Its tooltip tells you what the next click will do.

**Already looking at Explorer or another sidebar?** The button opens Codex. It only hides a pane when the Codex view is visible in its own active container.

<a id="install"></a>
## 📦 Choose your installer

| Desktop editor | Download v1.3.1 | What changes |
| --- | --- | --- |
| **Antigravity IDE** · workbench 1.107+ | [Antigravity VSIX](https://github.com/nhtofa/codex-title-sidebar-controls/releases/download/v1.3.1/codex-title-sidebar-controls-antigravity-1.3.1.vsix) | Places editor actions in the title bar and shows secondary sidebar icons at the top. |
| **Visual Studio Code** · 1.106+ | [VS Code VSIX](https://github.com/nhtofa/codex-title-sidebar-controls/releases/download/v1.3.1/codex-title-sidebar-controls-vscode-1.3.1.vsix) | Places editor actions in the title bar and uses VS Code’s own secondary sidebar, search and settings commands. |

1. **Install the official Codex extension** (`openai.chatgpt`) in your editor. Sign in through Codex if prompted.
2. **Select the VSIX for your editor.** Open Extensions with <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>, select **⋯ → Install from VSIX…**, and choose the downloaded file.
3. **Open a file.** Look for the Codex icon beside the gear in the title bar. Hover to confirm **Show Codex Sidebar**, then click it.

> [!TIP]
> **Two icons in the title bar?** Hover over each one. Right-click **Open Codex Sidebar** and hide that original shortcut. Keep **Show Codex Sidebar** or **Hide Codex Sidebar**. The separate Codex icon inside the secondary sidebar belongs there. This one-time choice stays in your editor profile.

<a id="controls"></a>
## 🎛️ The toolbar, left to right

| Control | What happens when you click |
| --- | --- |
| ▦ &nbsp; Layout | Opens the editor’s layout picker. |
| ◧ &nbsp; Primary sidebar | Shows or hides the primary sidebar, usually Explorer. |
| ⊟ &nbsp; Bottom panel | Toggles the panel with Terminal, Output and Problems. |
| ◨ &nbsp; Right pane | Toggles the Agent panel in Antigravity or the secondary sidebar in VS Code. |
| ↗ &nbsp; Quick Open | Opens file search. |
| ⚙ &nbsp; Settings | Opens the editor’s settings menu or settings page. |
| ◎ &nbsp; Codex | Opens Codex or hides its current pane. |

<a id="troubleshooting"></a>
## 🛠️ Troubleshooting

<details>
<summary><strong>The toolbar is missing or some actions are under ⋯</strong></summary>

Open a file first. The toolbar follows the active editor. A narrow window or a file type with many editor actions can put buttons in the overflow menu. Widen the window or right-click the toolbar to restore hidden actions.

Run **Codex Title & Sidebar Controls: Show Layout Setting** in the Command Palette and check that **Editor Actions Location** is set to **Title Bar**. Explicit user or workspace settings override the extension defaults.
</details>

<details>
<summary><strong>Codex is missing from the secondary sidebar</strong></summary>

In Antigravity, set **Auxiliary Activity Bar Location** to **Top**. Open the secondary sidebar and right-click the tab strip to check whether Codex is pinned. If you moved Codex into a custom view group, move it back to its original container for click-to-hide support.
</details>

<details>
<summary><strong>Upgrading from 1.2 or uninstalling</strong></summary>

Version 1.3.1 respects existing hidden buttons. To undo changes that v1.2 made on your behalf, run **Antigravity Controls: Restore Before Uninstall** while v1.2 is still installed. If you already upgraded, use the toolbar context menu to re-enable **Open Codex Sidebar**.

Disable or remove this extension to drop its layout defaults. Any settings or toolbar selections you made yourself stay in place.
</details>

## 🔒 What runs locally

The extension registers a fixed set of editor commands. It does not read your project files, inspect conversations, store credentials, edit the profile database or make network requests. The official Codex extension operates separately and handles sign-in and AI requests.

[Security review](docs/security-review.md) · [Report a vulnerability](SECURITY.md) · [Build and test](docs/development.md) · [Release notes](CHANGELOG.md)

---

Independent project by [@nhtofa](https://github.com/nhtofa). The toolbar illustration shows the intended layout. OpenAI owns the Codex name and Blossom logo. This extension is unaffiliated with OpenAI, Google and Microsoft. See [notices](LICENSE.txt).
