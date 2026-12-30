# Install

Each project installs separately in your vault’s hidden `.obsidian` directory.

## Theme

1. Extract `Kol.zip` into `.obsidian/themes/`. From source, copy [Kol](../themes/Kol) there directly. No build is needed.
2. Check that `.obsidian/themes/Kol/theme.css` and `manifest.json` are together.
3. In **Settings → Appearance**, select dark mode and **Kol**. [Adjust the reading column](../themes/Kol/README.md).

## Plugin

1. On desktop, extract `kol-workspace.zip` into `.obsidian/plugins/`. From source, [build the plugin](development.md#build-and-test) and copy `main.js`, `manifest.json` and `styles.css` into `.obsidian/plugins/kol-workspace/`.
2. Reload Obsidian and enable **Kol Workspace** in **Settings → Community plugins**.
3. Run **Kol Workspace: Toggle focus mode** from the command palette. [See shortcuts and settings](../plugins/kol-workspace/README.md).

To update, replace the same runtime files and reload Obsidian. Keep the plugin’s `data.json` to preserve your settings.
