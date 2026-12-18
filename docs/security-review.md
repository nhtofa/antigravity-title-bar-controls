# Codex Title & Sidebar Controls · Security review

The 1.3.1 rename retains the reviewed 1.3.0 runtime and extension IDs.


**Scope** · Local source import `b6c3670`, release source, editor contributions, packaging scripts, locked npm graph, Git history and both unpacked VSIX installers. This is a project review with local tests, not an independent certification.

## Findings and changes

| Area | Assessment | Release change |
| --- | --- | --- |
| Profile integrity | Medium. Version 1.2 opened a live editor database at startup. The editor could keep a stale cache or change its internal schema. Its busy timeout also ran synchronously. | Removed the SQLite dependency and all direct profile access. The editor’s toolbar menu owns the one-time hide choice. |
| Data minimization | Low. The old backup copied the whole hidden-command preference, which could reveal unrelated extension IDs. An error message could include a local path. | Removed backup creation, raw error logging, profile reads and disk writes from runtime code. Existing local backups are left in place. |
| Settings ownership | Medium. Commands in the old build could write user settings, with incomplete rollback if a later step failed. Other extensions can invoke registered commands. | Use declarative defaults. The settings shortcut opens a filtered settings page. No command edits user or workspace settings. |
| Build dependencies | Two moderate npm findings involved VSCE and its transitive dependency minimatch. The vulnerable package was outside the editor payload. | Pin VSCE 4.1.1 and override minimatch to 11.0.16 in the lockfile. The two affected ranges are documented in [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4). |
| Packaging | The earlier build depended on a previous local release directory. Packaging the workspace directly could include unrelated files. | Stage a fixed list of files and verify all ten ZIP entries per installer. Reject extra files and duplicated paths. |
| Editor compatibility | The Antigravity edition relied on host-specific command IDs that do not exist in VS Code. | Build two manifests, test each command map and verify command availability in each editor. |

## Trust boundaries

- **Untrusted workspaces.** Runtime code does not read project files, task definitions, settings values, URLs or environment variables. Menu visibility uses editor context keys. A context key can influence which button appears. It cannot supply a command ID or arguments.
- **Command invocation.** Only fixed command IDs are dispatched. The one settings query is constant. Handlers discard arguments from other extensions and command invocations. Another extension can still invoke a registered action and change which pane is visible.
- **View ownership.** A hide action requires both a visible Codex view and its matching active container. Moving the view into an unrelated group falls back to opening Codex. The host can change state between menu evaluation and the click. A hide command acts on a whole pane.
- **External services.** The runtime contains no network client, subprocess launcher, webview, telemetry collector, credential store or dynamic code loader. The editor renders documentation and may retrieve its images. The separate `openai.chatgpt` dependency has its own permissions and network behavior.
- **Build environment.** Build tools run only on the packaging machine. The packaging process uses a newly created staging folder, fixed asset paths, a validated publisher identifier and an argument array without a shell. Install dependencies with lifecycle scripts disabled.

## Evidence

| Check | Result for the release candidate |
| --- | --- |
| Source and history review | Inspected the original import, file list, commit metadata and release changes. Gitleaks 8.30.1 found no matching secrets in the scanned commits or extracted installers. |
| Dependency review | npm audit reported zero known issues after the override. Registry signature verification passed for 117 packages. The extension has zero runtime npm dependencies. |
| Automated checks | Eight tests passed, including 192 toolbar cases per editor, argument dropping, command disposal, target generation and static icon checks. |
| Host checks | Antigravity IDE 2.10.0 with workbench 1.107.0 and VS Code 1.106.3 activated the release payloads in isolated Windows profiles with Codex 26.1215.22330. All required command IDs were available. |
| Archive checks | Both packages passed the payload allowlist, CRC, manifest and asset comparisons. SHA-256 checksums accompany the downloads. |

## Limits and follow-up

No confirmed credential leak or high-severity issue was found in the reviewed release. Pattern-based scanning can miss unknown secrets. The tests did not audit the editor binaries, the official Codex implementation, third-party infrastructure or future updates. The host checks covered activation and registration. Visual layout, click behavior in a live conversation and every custom view arrangement still require manual QA.

Version 1.3 no longer edits earlier profile data. If upgrading, check [the migration notes](../README.md#troubleshooting). Use [private reporting](../SECURITY.md) for security concerns.
