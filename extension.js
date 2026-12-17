'use strict';
const vscode = require('vscode');

// These commands already exist in Antigravity. Only the icon changes with pane visibility.
exports.activate = function (context) {
  // Antigravity evaluates the view and container conditions when the menu changes.
  // The open command goes through Codex, while hiding only changes pane visibility.
  const codexActions = {
    codexOpen: 'chatgpt.openSidebar',
    codexHideSecondary: 'workbench.action.closeAuxiliaryBar',
    codexHidePrimary: 'workbench.action.closeSidebar',
    codexHidePanel: 'workbench.action.closePanel'
  };
  for (const [name, command] of Object.entries(codexActions)) {
    context.subscriptions.push(vscode.commands.registerCommand(
      'combinedControls.' + name, () => vscode.commands.executeCommand(command)
    ));
  }

  const actions = {
    sidebar: 'workbench.action.toggleSidebarVisibility',
    panel: 'workbench.action.togglePanel',
    agent: 'antigravity.openAgent'
  };
  for (const [control, command] of Object.entries(actions)) {
    for (const state of ['Show', 'Hide']) {
      context.subscriptions.push(vscode.commands.registerCommand(
        'combinedControls.' + control + state, () => vscode.commands.executeCommand(command)
      ));
    }
  }
  return require('./setup').register(context);
};
