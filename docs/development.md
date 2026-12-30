# Development

## Build and test

The theme is ready to copy. For the plugin, use Node.js 24+ and npm. From the repository root run `just setup`, `just test` and `just build`, or use npm directly.

```sh
cd plugins/kol-workspace
npm ci
npm test
npm run build
```

Obsidian declares CodeMirror as a peer. npm records it in the lockfile but skips installing it. The API definitions still pull in `@types/codemirror`.

The build type-checks and bundles `src/main.ts` into `main.js`. Obsidian supplies the host API. Run `npm run check` for types alone.

## Release checks

1. Set the version in the relevant manifest. For plugin releases, keep the npm package and lockfile versions in sync.
2. Run `just package` from the root with bsdtar installed. It tests and builds the plugin and creates two ZIPs in `dist/`. Use `just package-theme` or `just package-plugin` for one project. The [justfile](../justfile) lists the exact archive commands.
3. [Install](install.md) each archive alone, then both together. Check nested notes beside folders with icons on and off, and toggle focus mode twice to confirm the layout returns.
4. Open the [sample note](../examples/Kol%20%E2%80%94%20Field%20Notes.md) in Live Preview and Reading view. Check wrapping and copying in Reading view.
5. Record the Obsidian version you tested in the [README](../README.md).

Packaging is local. Distribute each ZIP separately so users can install only what they need.
