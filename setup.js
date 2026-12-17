'use strict';
const vscode = require('vscode');
const {changeButton} = require('./toolbar');
const KEY = 'toolbarSetup.v1';
const MODE = 'combinedControls.useToggle';
const defaults = {
  'workbench.editor.editorActionsLocation': 'titleBar',
  'workbench.auxiliaryActivityBar.location': 'top'
};
const tell = text => { void vscode.window.showInformationMessage(text); };
const warn = text => { void vscode.window.showWarningMessage(text); };

async function setup(context, mode) {
  if (!/antigravity/i.test(vscode.env.appName)) return;
  const state = context.globalState;
  const memory = state.get(KEY);
  const restore = mode === 'restore';
  const enabled = mode === 'auto' ? !memory?.restored : !restore;
  await vscode.commands.executeCommand('setContext', MODE, enabled);
  if (mode === 'auto' && memory) return;
  const cfg = vscode.workspace.getConfiguration();
  const overrides = {...memory?.overrides};
  let changed = false;
  try {
    if (restore) {
      for (const [key, value] of Object.entries(overrides)) {
        if (cfg.inspect(key)?.globalValue === defaults[key]) {
          await cfg.update(key, value, vscode.ConfigurationTarget.Global);
        }
        delete overrides[key];
      }
    } else if (mode === 'apply') {
      for (const [key,value] of Object.entries(defaults)) {
        const prev = cfg.inspect(key)?.globalValue;
        if (prev !== undefined && prev !== value) {
          overrides[key] = prev;
          await cfg.update(key, value, vscode.ConfigurationTarget.Global);
        }
      }
    }
    if (!restore || memory?.owned) changed = changeButton(context.globalStorageUri, !restore);
    await state.update(KEY,{restored:restore, owned: !restore && (changed || !!memory?.owned), overrides});
  } catch (err) {
    console.warn('Antigravity toolbar setup:', err.message);
    warn('Could not update the saved toolbar preference. Right-click the title bar to adjust Open Codex Sidebar, or run Antigravity Controls: Apply Codex Layout again.');
    return;
  }
  if (restore) {
    tell('Disable or uninstall Antigravity Title Bar Controls and restart the IDE to finish restoring your previous layout.');
    return;
  }
  if (Object.entries(defaults).some(([k,v])=>cfg.get(k)!==v)) {
    const apply = 'Apply to user settings';
    if (mode === 'auto') {
      void vscode.window.showInformationMessage('An existing layout setting overrides the Codex toolbar. Use title-bar controls and show secondary sidebar icons at the top?', apply)
        .then(choice => choice === apply ? setup(context,'apply') : undefined);
    } else {
      warn('A workspace setting overrides the Codex layout. Check Editor Actions Location and Auxiliary Activity Bar Location.');
    }
  }
  if (changed) tell('Codex toggle installed. Fully quit and reopen Antigravity IDE once to remove the original open-only button.');
  else if (mode === 'apply') tell('Codex toolbar layout applied.');
}

exports.register = function(context) {
  for (const mode of ['apply','restore']) {
    context.subscriptions.push(vscode.commands.registerCommand('combinedControls.'+mode, () => setup(context,mode)));
  }
  return setup(context,'auto');
};
