# Install

Clone this repository or download and extract the [source ZIP](https://github.com/gbo-dev/kol-obsidian/archive/refs/heads/main.zip). Install either project in your vault’s hidden `.obsidian` directory.

## Theme

1. Copy the [Kol folder](../themes/Kol) into `.obsidian/themes/`. No build is needed.
2. Check that `.obsidian/themes/Kol/theme.css` and `manifest.json` are together.
3. In **Settings → Appearance**, select dark mode and **Kol**. [Adjust the reading column](../themes/Kol/README.md).

## Plugin

1. On desktop, [build the plugin](development.md#build-and-test) and copy `main.js`, `manifest.json` and `styles.css` into `.obsidian/plugins/kol-workspace/`.
2. Reload Obsidian and enable **Kol Workspace** in **Settings → Community plugins**.
3. Run **Kol Workspace: Toggle focus mode** from the command palette. [See shortcuts and settings](../plugins/kol-workspace/README.md).

## Packaged ZIPs and updates

If you have [built the ZIPs](development.md#release-checks), extract `Kol.zip` into `.obsidian/themes/` and `kol-workspace.zip` into `.obsidian/plugins/`. Each archive includes its own folder.

To update, replace the same runtime files and reload Obsidian. Keep the plugin’s `data.json` to preserve your settings.
