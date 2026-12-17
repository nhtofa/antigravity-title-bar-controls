'use strict';

function forHost(base, host, publisher) {
  const p = structuredClone(base);
  if (host === 'antigravity') return p;
  if (host !== 'vscode') throw Error('Expected antigravity or vscode');
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/i.test(publisher || '')) throw Error('Pass a Marketplace publisher ID');

  p.publisher = publisher;
  p.name = 'title-bar-controls';
  p.displayName = 'Title Bar Controls';
  p.description = 'Open or hide the Codex sidebar with one click and keep layout, search and settings beside it in VS Code.';
  p.engines.vscode = '^1.106.0';
  delete p.contributes.configurationDefaults['workbench.auxiliaryActivityBar.location'];
  // Antigravity handles its own gear menu. VS Code uses its Settings command.
  const c = p.contributes;
  for (const item of [...c.commands, ...Object.values(c.menus).flat()]) {
    if (item.command === 'antigravity.editorModeSettings') item.command = 'combinedControls.settings';
    if (item.title) item.title = item.title.replace('Editor-Specific Settings', 'Open Settings')
      .replace('Agent Panel', 'Secondary Side Bar');
  }
  return p;
}
module.exports = forHost;
