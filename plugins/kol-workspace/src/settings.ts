import { Plugin, PluginSettingTab, Setting } from "obsidian";
export const defaults = {
  insetExplorer: true,
  icons: true,
  extensions: false,
  compact: false,
  dim: false,
};
export type Settings = typeof defaults;

export function readSettings(data: unknown): Settings {
  const values = { ...defaults };
  if (data && typeof data === "object") {
    for (const key of Object.keys(defaults) as (keyof Settings)[]) {
      const v = (data as Record<string, unknown>)[key];
      if (typeof v === "boolean") values[key] = v;
    }
  }
  return values;
}

const options: [keyof Settings, string, string][] = [
  [
    "dim",
    "Dim inactive lines in focus mode",
    "Keep the current paragraph bright in the editor.",
  ],
  [
    "extensions",
    "Show Markdown extensions",
    "Add a small md label to Markdown files.",
  ],
  [
    "compact",
    "Auto-hide properties",
    "Reveal expanded properties on hover or keyboard focus. The native collapse arrow still works.",
  ],
  [
    "insetExplorer",
    "Inset file explorer",
    "Use a rounded panel in the Kol theme. Turn off for a flush sidebar with a left-aligned toolbar.",
  ],
  ["icons", "File type icons", "Show an icon for each file in the explorer."],
];

export class Preferences extends PluginSettingTab {
  constructor(
    private owner: Plugin,
    private prefs: Settings,
    private refresh: () => void,
  ) {
    super(owner.app, owner);
  }
  display() {
    this.containerEl.empty();
    for (const [key, name, desc] of options) {
      new Setting(this.containerEl)
        .setName(name)
        .setDesc(desc)
        .addToggle((t) =>
          t.setValue(this.prefs[key]).onChange(async (v) => {
            this.prefs[key] = v;
            this.refresh();
            await this.owner.saveData(this.prefs);
          }),
        );
    }
  }
}
