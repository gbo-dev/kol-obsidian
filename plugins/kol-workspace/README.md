# Kol Workspace

Build the plugin as described in the repository README. Copy the three runtime files into the desktop vault’s `.obsidian/plugins/` directory, reload Obsidian and enable Kol Workspace. The plugin runs locally.

Press **Cmd+Option+Shift+F** on macOS or **Ctrl+Alt+Shift+F** elsewhere to toggle focus mode. You can reassign it in Hotkeys. The command hides sidebars, tabs, view headers, properties and the status bar without changing the saved layout. Use the same shortcut to restore them. Escape inside the Vim editor stays available for Vim.

The plugin labels fenced code in Reading view and adds file icons in the main window. Settings let you hide icons, show md labels, auto-hide expanded properties until hover or keyboard focus, and dim inactive editor lines during focus mode. Dimming follows logical editor lines, including wrapped text. The last three options start off.

The file explorer enhancements and focus toggle target the main desktop window. The plugin does not change note contents.

Code blocks have a language badge and wrap and copy buttons. Reading view sizes blocks from rendered content. The editor estimates width from the longest line in a complete top-level fence, using monospace character widths. Turning wrap off scrolls long lines individually in the editor and the entire block in Reading view. Controls are local to the current view.

## Development

The plugin entry point in `src/main.ts` registers focus mode, explorer icons, property visibility and code blocks. Settings are loaded and validated in `src/settings.ts`. Modules register their own cleanup and receive preference changes through update callbacks. Code blocks share one toolbar between Reading view and the CodeMirror editor extension. Fence parsing and wrap tracking are tested without launching Obsidian.

Run `npm run check` to type-check, `npm test` for regression tests and `npm run build` to regenerate the runtime bundle. Keep vault-specific preferences out of source control.

In Settings → Kol Workspace, turn off **Inset file explorer** to use a flush sidebar and left-aligned toolbar with the Kol theme. The inset layout is the default.
