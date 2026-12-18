"""Check the exact release payloads with Python 3.10+ and no external packages."""
import hashlib
import json
from pathlib import Path
import sys
import xml.etree.ElementTree as ET
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
base = json.loads((root / 'package.json').read_text(encoding='utf-8'))
version = base['version']
shared = {'extension.js', 'resources/icon.png', 'resources/blossom-black.svg',
          'resources/blossom-white.svg', 'LICENSE.txt'}
allowed = {'[Content_Types].xml', 'extension.vsixmanifest',
           'extension/package.json', 'extension/readme.md', 'extension/changelog.md'}
allowed.update('extension/' + name for name in shared)


def require(ok, detail):
    if not ok:
        raise SystemExit(f'Verification failed: {detail}')


def verify(host, publisher):
    path = root / 'dist' / f'codex-title-sidebar-controls-{host}-{version}.vsix'
    with ZipFile(path) as archive:
        names = archive.namelist()
        require(len(names) == len(allowed) and set(names) == allowed, 'unexpected path or duplicate entry')
        require(sum(f.file_size for f in archive.infolist()) < 512_000, 'unexpected unpacked size')
        require(archive.testzip() is None, 'CRC mismatch')
        for file in shared:
            require(archive.read('extension/' + file) == (root / file).read_bytes(), file)
        for xml in ['[Content_Types].xml', 'extension.vsixmanifest']:
            ET.fromstring(archive.read(xml))
        for name in ('black', 'white'):
            svg = ET.fromstring(archive.read(f'extension/resources/blossom-{name}.svg'))
            require(len(svg) == 1 and svg[0].tag == '{http://www.w3.org/2000/svg}path', name)
            require(set(svg[0].attrib) == {'d', 'fill'} and svg[0].attrib['fill'] == name, name)
        p = json.loads(archive.read('extension/package.json'))
        require(p['version'] == version and p['publisher'] == publisher, 'identity')
        title = 'Codex Title & Sidebar Controls'
        manifest = ET.fromstring(archive.read('extension.vsixmanifest'))
        require(manifest.findtext('.//{*}DisplayName') == title == p['displayName'], 'display name')
        require('github.com/nhtofa/codex-title-sidebar-controls.git' in p['repository']['url'], 'source URL')
        name = 'combined-controls' if host == 'antigravity' else 'title-bar-controls'
        require(p['name'] == name and p['main'] == './extension.js', 'entry point')
        require(not set(p).intersection({'scripts', 'dependencies', 'devDependencies',
                                        'extensionPack', 'enabledApiProposals', 'activationEvents'}), 'unexpected execution surface')
        require(p['extensionDependencies'] == ['openai.chatgpt'], 'unexpected extension')
        require(set(p['contributes']) == {'commands', 'menus', 'configurationDefaults'}, 'contributions')
        require(set(p['contributes']['menus']) == {'editor/title', 'commandPalette'}, 'menus')
        readme = archive.read('extension/readme.md').decode('utf-8')
        require('file:///' not in readme and 'localhost' not in readme, 'local documentation links')
    return hashlib.sha256(path.read_bytes()).hexdigest() + '  ' + path.name


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Pass the VS Code publisher ID as the only argument.')
    entries = [verify('antigravity', base['publisher']), verify('vscode', sys.argv[1])]
    (root / 'dist' / 'SHA256SUMS.txt').write_text('\n'.join(entries) + '\n', encoding='ascii', newline='\n')
    print(*entries, sep='\n')
