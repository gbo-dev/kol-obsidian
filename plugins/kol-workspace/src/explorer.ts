import { Plugin, setIcon } from "obsidian";
import type { Settings } from "./settings";
const types = new Map(
  Object.entries({
    md: "file-text",
    pdf: "book-open",
    canvas: "layout-dashboard",
    base: "table",
    csv: "table",
    json: "file-code",
  }),
);
function iconFor(path: string) {
  const ext = path.slice(path.lastIndexOf(".") + 1).toLowerCase();
  if (/^(png|jpe?g|gif|webp|svg|avif|bmp)$/.test(ext)) return "image";
  if (/^(mp3|wav|flac|m4a|ogg)$/.test(ext)) return "music";
  if (/^(mp4|mov|webm|mkv)$/.test(ext)) return "video";
  return types.get(ext) ?? "file";
}
const selector = ".nav-file-title[data-path]";
function decorate(root: Element) {
  const rows = root.matches(selector)
    ? [root]
    : root.querySelectorAll(selector);
  for (const row of rows) {
    const name = iconFor(row.getAttribute("data-path") ?? "");
    let icon = row.querySelector<HTMLElement>(":scope > .kol-file-icon");
    if (icon?.dataset.icon === name) continue;
    if (!icon) {
      icon = document.createElement("span");
      icon.className = "kol-file-icon";
      icon.setAttribute("aria-hidden", "true");
      row.prepend(icon);
    }
    icon.dataset.icon = name;
    setIcon(icon, name);
  }
}

export function registerExplorer(plugin: Plugin) {
  let tree: Element | null = null,
    enabled = false;
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes" && record.target instanceof Element)
        decorate(record.target);
      for (const el of record.addedNodes)
        if (
          el instanceof Element &&
          !el.classList.contains("kol-file-icon")
        )
          decorate(el);
    }
  });
  function watch() {
    const next = enabled
      ? document.querySelector(".nav-files-container")
      : null;
    if (next === tree) return;
    observer.disconnect();
    tree?.querySelectorAll(".kol-file-icon").forEach((e) => e.remove());
    tree = next;
    if (tree) {
      decorate(tree);
      observer.observe(tree, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-path"],
      });
    }
  }
  plugin.app.workspace.onLayoutReady(watch);
  plugin.registerEvent(plugin.app.workspace.on("layout-change", watch));
  plugin.register(() => {
    enabled = false;
    watch();
    document.body.classList.remove(
      "kol-extensions",
      "kol-flush-explorer",
    );
  });
  return ({ icons, extensions, insetExplorer }: Settings) => {
    document.body.classList.toggle("kol-flush-explorer", !insetExplorer);
    document.body.classList.toggle("kol-extensions", extensions);
    enabled = icons;
    watch();
  };
}
