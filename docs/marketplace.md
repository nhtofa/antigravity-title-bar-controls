# Codex Title & Sidebar Controls

![Illustration of the Codex sidebar toggle beside the layout, search and settings controls](https://raw.githubusercontent.com/nhtofa/codex-title-sidebar-controls/v1.3.1/docs/overview.png)

**Open Codex with one click. Click again to hide it.** The same icon stays beside your layout, pane, Quick Open and settings controls. Its tooltip changes from **Show Codex Sidebar** to **Hide Codex Sidebar**.

## ✨ Get started

1. Use Visual Studio Code desktop 1.106 or later with the [OpenAI Codex extension](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt).
2. Open a file. Look for **Show Codex Sidebar** in the title bar.
3. Click the icon to show Codex. Click it again to hide the pane.

If you see two icons in the title bar, right-click **Open Codex Sidebar** and hide that original shortcut. Keep **Show Codex Sidebar**. The icon in the sidebar itself is separate.

## ⚙️ Layout

This extension sets the default editor action location to the title bar. Your explicit preferences take priority. Run **Codex Title & Sidebar Controls: Show Layout Setting** to check the setting. Some buttons may appear under **⋯** on narrow displays.

Click-to-hide works when the Codex view is visible in its own active container. If you moved the view into a shared group, restore its original container.

## 🔒 Privacy

Codex Title & Sidebar Controls uses local editor commands. It does not inspect your files, collect prompts, store credentials, write to your profile database or send telemetry. The official Codex extension handles sign-in and network requests separately.

[Support](https://github.com/nhtofa/codex-title-sidebar-controls/issues) · [Security review](https://github.com/nhtofa/codex-title-sidebar-controls/blob/main/docs/security-review.md)

Independent project. OpenAI owns the Codex name and Blossom logo. No affiliation with OpenAI or Microsoft.
