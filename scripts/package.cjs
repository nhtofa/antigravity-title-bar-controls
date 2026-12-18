'use strict';

// The build runs outside the extension host. Copy only the files a user needs.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const forHost = require('./target.cjs');
const root = path.resolve(__dirname, '..');
const [host, publisher] = process.argv.slice(2);
const p = forHost(require('../package.json'), host, publisher);
for (const key of ['devDependencies', 'scripts', 'overrides']) delete p[key];
const vsce = require.resolve('@vscode/vsce');
const bin = path.resolve(path.dirname(vsce), '..', 'vsce');
const target = path.join(root, 'dist', 'codex-title-sidebar-controls-' + host + '-' + p.version + '.vsix');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'codex-controls-'));
try {
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.mkdirSync(path.join(temp, 'resources'));
  const assets = ['extension.js', 'LICENSE.txt', 'CHANGELOG.md', 'resources/icon.png',
    'resources/blossom-white.svg', 'resources/blossom-black.svg'];
  p.files = [...assets, 'README.md'];
  for (const file of assets) {
    const source = path.join(root, file);
    if (!fs.lstatSync(source).isFile()) throw Error('Expected regular file ' + file);
    fs.copyFileSync(source, path.join(temp, file));
  }
  const readme = host === 'vscode' ? 'docs/marketplace.md' : 'README.md';
  fs.copyFileSync(path.join(root, readme), path.join(temp, 'README.md'));
  fs.writeFileSync(path.join(temp, 'package.json'), JSON.stringify(p, null, 2) + '\n');
  const result = spawnSync(process.execPath, [bin, 'package', '--no-dependencies', '--out', target],
    {cwd: temp, stdio: 'inherit', shell: false});
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error('Packaging failed');
} finally {
  fs.rmSync(temp, {recursive: true, force: true});
}
