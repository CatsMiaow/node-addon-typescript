# node-addon-typescript

Node.js WebAssembly and Rust addons TypeScript example

## Prerequisites

- [Node.js](https://nodejs.org/) v24+
- [rustup](https://rustup.rs/)

## Configure

```sh
npm ci
```

## Build

```sh
npm run addon:build # Rust
npm run asbuild # WebAssembly
```

## Run Testing

```sh
npx tsx src/index
# OR
npm start
```

### Links

- [Node-API](https://nodejs.org/api/n-api.html)
- [NAPI-RS](https://napi.rs)
- [AssemblyScript](https://www.assemblyscript.org)
- [Wasmer](https://wasmer.io)
- [wasm-bindgen](https://github.com/wasm-bindgen/wasm-bindgen)
