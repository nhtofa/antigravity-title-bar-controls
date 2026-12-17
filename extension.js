'use strict';

const vscode = require('vscode');
const manifest = require('./package.json');

// Never forward arguments from command URIs, keybindings or other extensions.
function activate(context) {
  const antigravity = manifest.name === 'combined-controls';
  const actions = {
    codexOpen: 'chatgpt.openSidebar',
    codexHideSecondary: 'workbench.action.closeAuxiliaryBar',
    codexHidePrimary: 'workbench.action.closeSidebar',
    codexHidePanel: 'workbench.action.closePanel',
    search: antigravity ? 'workbench.action.quickOpenWithModes' : 'workbench.action.quickOpen',
    layoutSettings: 'workbench.action.openSettings'
  };
  const panes = {
    sidebar: 'workbench.action.toggleSidebarVisibility',
    panel: 'workbench.action.togglePanel',
    agent: antigravity ? 'antigravity.openAgent' : 'workbench.action.toggleAuxiliaryBar'
  };
  for (const [pane, command] of Object.entries(panes)) {
    actions[pane + 'Show'] = command;
    actions[pane + 'Hide'] = command;
  }
  if (!antigravity) actions.settings = 'workbench.action.openSettings';

  for (const [name, command] of Object.entries(actions)) {
    const args = name === 'layoutSettings' ? ['@id:workbench.editor.editorActionsLocation'] : [];
    context.subscriptions.push(vscode.commands.registerCommand(
      'combinedControls.' + name,
      () => vscode.commands.executeCommand(command, ...args)
    ));
  }
}

module.exports = { activate };
