# codeWalk-frontend

The codeWalk VS Code extension. Holds the extension, the parser and the webview screens.

## Needs

- [Bun](https://bun.sh) 1.4.2 (pinned in `package.json`)
- Node.js 24 (pinned in `.nvmrc`, used by the VS Code tools). Run `nvm use` first.
- VS Code 1.140 or newer

## Install

```bash
bun install
```

## Build

```bash
bun run build
```

- `dist/extension.js` — the extension (esbuild)
- `dist/parser.js` — the parser (esbuild)
- `dist/webview/` — the React screens (Vite)

`bun run watch` rebuilds the extension and parser on save.

## Try it

Open this folder in VS Code and press **F5**. A second VS Code window opens with the extension loaded. Run **"codeWalk: Hello"** from the command palette.

## Test

```bash
bun run test          # unit tests (Vitest)
bun run test:vscode   # runs the extension inside a real VS Code
bun run lint          # Biome
bun run lint:fix      # Biome, fixing what it can
bun run typecheck     # TypeScript
```

## Package

```bash
bun run package
```

Makes a `.vsix` file you can install with **Extensions → … → Install from VSIX**.

## API contract

The typed backend client comes from the `codewalk-api` package, installed from a `codeWalk-backend` GitHub tag (`api-v*`). It is added once tag `api-v1.0.0` exists. Renovate then opens a pull request for every new contract version.
