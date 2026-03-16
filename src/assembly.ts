/**
 * https://nodejs.org/en/learn/getting-started/nodejs-with-webassembly
 * https://www.assemblyscript.org/getting-started.html
 */
import { readFileSync } from 'node:fs';

import type * as WasmModule from '../addons/release.wasm.js';
type WasmModule = typeof WasmModule & WebAssembly.Exports;

const wasmFilePath = './addons/release.wasm';

export async function getWasmModule(): Promise<WasmModule> {
  const wasmBuffer = readFileSync(wasmFilePath);
  const { instance } = await WebAssembly.instantiate(wasmBuffer);

  return <WasmModule>instance.exports;
}
