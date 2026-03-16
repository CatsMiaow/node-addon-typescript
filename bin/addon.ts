import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const addons = join(root, 'addons');

function build(manifest: string, output: string, dts: string): void {
  execFileSync('napi', ['build', '--manifest-path', manifest, '--release', '--no-js', '--dts', dts, '-o', addons], {
    stdio: 'inherit',
    cwd: root,
  });
  renameSync(join(addons, 'index.node'), join(addons, output));
}

for (const name of ['addon', 'demo']) {
  build(join(root, `rust/${name}/Cargo.toml`), `${name}.node`, `${name}.d.ts`);
}
