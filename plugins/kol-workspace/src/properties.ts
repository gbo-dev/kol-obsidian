import type { Plugin } from "obsidian";
import type { Settings } from "./settings";

export function registerProperties(plugin: Plugin) {
  plugin.register(() => document.body.classList.remove("kol-compact"));
  return ({ compact }: Settings) =>
    document.body.classList.toggle("kol-compact", compact);
}
