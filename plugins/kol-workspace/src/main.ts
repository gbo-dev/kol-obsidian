import { Plugin } from "obsidian";
import { registerFocus } from "./focus";
import { registerExplorer } from "./explorer";
import { registerProperties } from "./properties";
import { registerCodeBlocks } from "./code-blocks";
import { readSettings, Preferences } from "./settings";

class KolWorkspace extends Plugin {
  async onload() {
    const settings = readSettings(await this.loadData());
    const apply = [
      registerFocus(this),
      registerExplorer(this),
      registerProperties(this),
    ];
    registerCodeBlocks(this);
    const refresh = () => apply.forEach((update) => update(settings));
    refresh();
    this.addSettingTab(new Preferences(this, settings, refresh));
  }
}
export = KolWorkspace;
