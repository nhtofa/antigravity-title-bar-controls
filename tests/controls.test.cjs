'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const forHost = require('../scripts/target.cjs');
const original = require('../package.json');
const root = path.resolve(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'extension.js'), 'utf8');

// Evaluate only the small context expression subset used by this extension.
function condition(when, values) {
  const tokens = when.match(/[.\w-]+|==|&&|\|\||[!()]/g);
  assert.equal(tokens.join(''), when.replace(/\s/g, ''));
  let i = 0;
  function atom() {
    const key = tokens[i++];
    if (key === '!') return !atom();
    if (key === '(') {
      const value = or();
      assert.equal(tokens[i++], ')');
      return value;
    }
    if (tokens[i] === '==') {
      i++;
      return values[key] === tokens[i++];
    }
    return Boolean(values[key]);
  }
  function and() {
    let r = atom();
    while (tokens[i] === '&&') { i++; r = atom() && r; }
    return r;
  }
  function or() {
    let r = and();
    while (tokens[i] === '||') { i++; r = and() || r; }
    return r;
  }
  const result = or();
  assert.equal(i, tokens.length);
  return result;
}

function host(p) {
  const handlers = new Map();
  const calls = [];
  const commands = {
    registerCommand(name, fn) {
      assert(!handlers.has(name));
      handlers.set(name, fn);
      return {dispose: () => handlers.delete(name)};
    },
    executeCommand(...args) { calls.push(args); }
  };
  const mod = {exports: {}};
  vm.runInNewContext(code, {module:mod, require(name) {
    if (name === 'vscode') return {commands};
    if (name === './package.json') return p;
    throw Error('Unexpected runtime dependency ' + name);
  }});
  const subscriptions = [];
  mod.exports.activate({subscriptions});
  assert.equal(calls.length, 0);
  return {handlers,calls,subscriptions};
}

for (const target of ['antigravity','vscode']) {
  const p = forHost(original,target,'example');
  const c = p.contributes;
  test(target+' preserves the extension ID and uses the same public name', () => {
    const name = 'Codex Title & Sidebar Controls';
    assert.equal(p.displayName, name);
    assert.equal(p.name,target === 'antigravity' ? 'combined-controls' : 'title-bar-controls');
    assert.equal(c.commands.find(item => item.command === 'combinedControls.layoutSettings').title,
      name + ': Show Layout Setting');
    assert.equal(p.repository.url, 'https://github.com/nhtofa/codex-title-sidebar-controls.git');
  });
  test(target+' registers fixed commands and drops untrusted arguments', () => {
    const h = host(p);
    const vs = target === 'vscode';
    const allowed = {
      codexOpen:'chatgpt.openSidebar', codexHidePrimary:'workbench.action.closeSidebar',
      codexHideSecondary:'workbench.action.closeAuxiliaryBar', codexHidePanel:'workbench.action.closePanel',
      search:vs?'workbench.action.quickOpen':'workbench.action.quickOpenWithModes',
      layoutSettings:'workbench.action.openSettings'
    };
    if (vs) allowed.settings='workbench.action.openSettings';
    for (const suffix of ['Show','Hide']) {
      allowed['agent'+suffix]=vs?'workbench.action.toggleAuxiliaryBar':'antigravity.openAgent';
      allowed['sidebar'+suffix]='workbench.action.toggleSidebarVisibility';
      allowed['panel'+suffix]='workbench.action.togglePanel';
    }
    assert.equal(h.handlers.size,Object.keys(allowed).length);
    for (const [key,id] of Object.entries(allowed)) {
      const name='combinedControls.'+key;
      assert(c.commands.some(m=>m.command===name));
      h.handlers.get(name)({command:'unknown'}, 'untrusted-value');
      const args = key==='layoutSettings' ? ['@id:workbench.editor.editorActionsLocation'] : [];
      assert.deepEqual(h.calls.shift(),[id,...args]);
    }
    h.subscriptions.forEach(d=>d.dispose());
    assert.equal(h.handlers.size,0);
    assert.deepEqual(p.extensionDependencies,['openai.chatgpt']);
    assert.equal(c.configurationDefaults['workbench.auxiliaryActivityBar.location'],vs?undefined:'top');
    assert.equal(c.configurationDefaults['workbench.editor.editorActionsLocation'],'titleBar');
    assert.equal(p.dependencies,undefined);
    assert.equal(p.activationEvents,undefined);
    if(vs) assert(!JSON.stringify(c).includes('antigravity.'));
  });
  test(target+' chooses one toggle in 192 view and pane combinations', () => {
    const parts={activeAuxiliary:'HideSecondary',activeViewlet:'HidePrimary',activePanel:'HidePanel'};
    for (const [view,container] of [['sidebarView','codexViewContainer'],['sidebarSecondaryView','codexSecondaryViewContainer']]) {
      for (const [part,hide] of Object.entries(parts)) for(let flags=0;flags<32;flags++){
        const keys={
          'config.workbench.editor.editorActionsLocation':'titleBar',
          sideBarVisible:!!(flags&1),panelVisible:!!(flags&2),auxiliaryBarVisible:!!(flags&4),
          ['view.chatgpt.'+view+'.visible']:!!(flags&8),
          [part]:flags&16?'workbench.view.extension.'+container:'workbench.view.explorer'
        };
        const visible=c.menus['editor/title'].filter(m=>condition(m.when,keys));
        assert.equal(visible.length,7);
        const toggles=visible.filter(m=>m.command.startsWith('combinedControls.codex'));
        assert.equal(toggles.length,1);
        assert.equal(toggles[0].command,'combinedControls.codex'+((flags&24)===24?hide:'Open'));
        keys['config.workbench.editor.editorActionsLocation']='default';
        assert(!c.menus['editor/title'].some(m=>condition(m.when,keys)));
      }
    }
  });
}

test('toolbar artwork is local and contains only a static SVG path',()=>{
  const icons=original.contributes.commands.filter(c=>c.command.startsWith('combinedControls.codex'));
  assert.equal(icons.length,4);
  for(const item of icons) {
    assert.deepEqual(item.icon,icons[0].icon);
    for(const [theme,f] of Object.entries(item.icon)) {
      assert.equal(f,'resources/blossom-'+(theme==='light'?'black':'white')+'.svg');
      const data=fs.readFileSync(path.join(root,f),'utf8');
      assert.deepEqual(data.match(/<\/?[a-z]+/gi),['<svg','<path','</svg']);
      assert.doesNotMatch(data,/href|style=|on\w+\s*=|<!|url\s*\(/i);
    }
  }
});
test('target generation rejects invalid names and does not mutate the original',()=>{
  assert.throws(()=>forHost(original,'other'));
  assert.throws(()=>forHost(original,'vscode','../invalid'));
  assert.equal(original.name,'combined-controls');
});
