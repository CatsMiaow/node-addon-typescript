import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

['release'].forEach((name: string) => {
  const src = join(import.meta.dirname, `../build/${name}.wasm`);
  const dest = join(import.meta.dirname, `../addons/${name}.wasm`);

  copyFileSync(src, dest);
});
