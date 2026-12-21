import { cpSync, copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = process.cwd();
const out = join(root, 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'vendor'), { recursive: true });
mkdirSync(join(out, 'icons'), { recursive: true });
copyFileSync(join(root, 'index.html'), join(out, 'index.html'));
copyFileSync(join(root, 'node_modules/three/build/three.module.js'), join(out, 'vendor/three.module.js'));
for (const file of ['manifest.webmanifest', 'sw.js']) {
  copyFileSync(join(root, file), join(out, file));
}
cpSync(join(root, 'icons'), join(out, 'icons'), { recursive: true });
console.log('Built offline-capable web app in ./www');