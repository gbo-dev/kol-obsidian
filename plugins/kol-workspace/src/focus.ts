import type { Plugin } from "obsidian";
import type { Settings } from "./settings";

export function registerFocus(plugin: Plugin) {
  const classes = document.body.classList;
  plugin.addCommand({
    id: "toggle-focus",
    name: "Toggle focus mode",
    hotkeys: [{ modifiers: ["Mod", "Alt", "Shift"], key: "F" }],
    callback: () => {
      classes.toggle("kol-focus");
    },
  });
  plugin.registerDomEvent(document, "keydown", (e) => {
    if (
      e.key !== "Escape" ||
      e.defaultPrevented ||
      !classes.contains("kol-focus")
    )
      return;
    if (e.target instanceof Element && e.target.closest(".cm-vimMode")) return;
    if (!document.querySelector(".modal-container,.menu,.suggestion-container"))
      classes.remove("kol-focus");
  });
  plugin.register(() => classes.remove("kol-focus", "kol-dim"));
  return ({ dim }: Settings) => classes.toggle("kol-dim", dim);
}
