import { createRequire } from 'node:module';

import { getWasmModule } from './assembly.js';

import type * as AddonType from '../addons/addon.js';
import type * as DemoType from '../addons/demo.js';
import { logger } from './logger.js';

const require = createRequire(import.meta.url);
const { calc: rust, test } = require('../addons/addon.node') as typeof AddonType;
const demo = require('../addons/demo.node') as typeof DemoType;

logger.log('demo', demo);
logger.log('demo.hello', demo.hello()); // world

// logger.log('addon', addon);
logger.log('test.hello', test.hello()); // world
logger.log('test.foo', test.foo()); // bar

(async (): Promise<void> => {
  try {
    const assembly = await getWasmModule();

    const size = 1000000000;
    let now: number;
    let count: number = 0;
    let result: number;

    logger.log(`> ${size.toLocaleString()} loop: NodeCase(N) vs. RustCase(R) vs. AssemblyCase(A)`);

    // #region case1 - performance.now()
    for (let i = 1; i <= 10; i += 1) {
      count = 0;
      now = performance.now();
      for (let j = 0; j < size; j += 1) {
        count ^= j;
      }
      const node1 = performance.now() - now;

      now = performance.now();
      result = await rust.loop(size);
      const rust1 = performance.now() - now;
      if (result !== count) {
        throw new Error(`InvalidRust: ${result}`);
      }

      now = performance.now();
      result = assembly.loop(size);
      const as1 = performance.now() - now;
      if (result !== count) {
        throw new Error(`InvalidAssembly: ${result}`);
      }

      logger.log(`> case1-${i}: N ${node1}ms / R ${rust1}ms / A ${as1}ms`);
    }
    // #endregion case1

    // #region case2 - Date.now()
    for (let i = 1; i <= 10; i += 1) {
      count = 0;
      now = Date.now();
      for (let k = 0; k < size; k += 1) {
        count ^= k;
      }
      const node2 = Date.now() - now;

      now = Date.now();
      result = await rust.loop(size);
      const rust2 = Date.now() - now;
      if (result !== count) {
        throw new Error(`InvalidRust: ${result}`);
      }

      now = Date.now();
      result = assembly.loop(size);
      const as2 = Date.now() - now;
      if (result !== count) {
        throw new Error(`InvalidAssembly: ${result}`);
      }

      logger.log(`> case2-${i}: N ${node2}ms / R ${rust2}ms / A ${as2}ms`);
    }
    // #endregion case2

    logger.log(`> ${size.toLocaleString()} loop: End.`);
  } catch (err) {
    logger.error(err);
  }
})();
