import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

['demo', 'addon'].forEach((name: string) => {
  const src = join(import.meta.dirname, `../build/Release/${name}.node`);
  const dest = join(import.meta.dirname, `../addons/${name}.node`);

  copyFileSync(src, dest);
});
