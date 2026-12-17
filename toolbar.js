'use strict';

const path = require('node:path');
const fs = require('node:fs');
const KEY = 'menu.hiddenCommands';
const OPEN = 'chatgpt.openSidebar';

// Antigravity stores toolbar visibility separately from settings.json.
// Limit this compatibility code to one preference in the current local profile.
function changeButton(storage, hide) {
  if (!['file','vscode-userdata'].includes(storage.scheme) || storage.authority || !path.isAbsolute(storage.fsPath)) throw new Error('Unsupported profile');
  const directory = storage.fsPath;
  const root = path.dirname(directory);
  if (path.basename(directory).toLowerCase() !== 'local-tools.combined-controls' ||
      path.basename(root) !== 'globalStorage') throw new Error('Unexpected storage path');
  const dbFile = path.join(root, 'state.vscdb');
  if (!fs.lstatSync(dbFile).isFile()) throw new Error('Missing profile database');
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(dbFile);
  try {
    db.exec('PRAGMA busy_timeout=500; BEGIN IMMEDIATE');
    const row = db.prepare('SELECT value FROM ItemTable WHERE key=?').get(KEY);
    const binary = row && row.value instanceof Uint8Array;
    const raw = row ? (binary ? Buffer.from(row.value).toString('utf8') : row.value) : '{}';
    const prefs = JSON.parse(raw);
    if (!prefs || typeof prefs !== 'object' || Array.isArray(prefs)) throw new Error('Unknown menu format');
    const editor = Object.hasOwn(prefs, 'EditorTitle') ? prefs.EditorTitle : [];
    if (!Array.isArray(editor) || !editor.every(id => typeof id === 'string')) throw new Error('Unknown toolbar format');
    const changed = editor.includes(OPEN) !== hide;
    if (changed) {
      if (hide) {
        fs.mkdirSync(directory, {recursive:true});
        const backup = path.join(directory, 'before-codex-button.json');
        if (!fs.existsSync(backup)) fs.writeFileSync(backup, raw, {flag:'wx', mode:0o600});
        prefs.EditorTitle = [...editor, OPEN];
      } else {
        prefs.EditorTitle = editor.filter(id => id !== OPEN);
        if (!prefs.EditorTitle.length) delete prefs.EditorTitle;
      }
      const value = JSON.stringify(prefs);
      const query = row ? 'UPDATE ItemTable SET value=? WHERE key=?' : 'INSERT INTO ItemTable(value,key) VALUES(?,?)';
      if (db.prepare(query).run(binary ? Buffer.from(value) : value, KEY).changes !== 1) throw new Error('Update failed');
    }
    db.exec('COMMIT');
    return changed;
  } catch (err) {
    try { db.exec('ROLLBACK'); } catch {}
    throw err;
  } finally { db.close(); }
}
module.exports = {changeButton};
