# Kol Obsidian

**Kol** is an OLED dark theme with a warm Gruvbox palette. **Kol Workspace** is an optional desktop plugin for focus mode, file icons, compact properties and code controls. Each works independently.

## Theme

Copy [themes/Kol](themes/Kol) into the vault’s `.obsidian/themes/` folder. Choose Kol in Appearance with dark mode enabled. The workspace layout, tab styling and narrow file explorer scrollbar are included. Enable Readable line length in Editor settings for a centered 864px column. Large blocks can expand to 984px when space allows. Set text and monospace fonts in Obsidian.

## Plugin

Use Node.js 24 or newer and npm. From the repository root run

```sh
cd plugins/kol-workspace
npm ci
npm test
npm run build
```

Copy `manifest.json`, `main.js` and `styles.css` to `.obsidian/plugins/kol-workspace/`. Reload Obsidian and enable Kol Workspace. The build generates `main.js` and leaves Obsidian and CodeMirror to the host application.

See the [plugin guide](plugins/kol-workspace/README.md) for shortcuts and module boundaries. Try the sample in [examples](examples) in both Live Preview and Reading view.
