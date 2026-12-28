const { Plugin, PluginSettingTab, Setting, setIcon } = require("obsidian");

const options = [
  ["dim", "Dim inactive lines in focus mode", "Keep the current paragraph bright in the editor."],
  ["extensions", "Show Markdown extensions", "Add a small md label to Markdown files."],
  ["compact", "Auto-hide properties", "Reveal expanded properties on hover or keyboard focus. The native collapse arrow still works."],
  ["icons", "File type icons", "Show an icon for each file in the explorer."],
];

function iconFor(path) {
  const ext = path.split(".").pop().toLowerCase();
  if (/^(png|jpe?g|gif|webp|svg|avif|bmp)$/.test(ext)) return "image";
  if (/^(mp3|wav|flac|m4a|ogg)$/.test(ext)) return "music";
  if (/^(mp4|mov|webm|mkv)$/.test(ext)) return "video";
  return ({md:"file-text", pdf:"book-open", canvas:"layout-dashboard",
    base:"table", csv:"table", json:"file-code"})[ext] || "file";
}

class Preferences extends PluginSettingTab {
  display() {
    this.containerEl.empty();
    for (const [key, name, desc] of options) {
      new Setting(this.containerEl).setName(name).setDesc(desc)
        .addToggle(t => t.setValue(this.plugin.prefs[key]).onChange(async v => {
          this.plugin.prefs[key] = v;
          this.plugin.apply();
          await this.plugin.saveData(this.plugin.prefs);
        }));
    }
  }
}

module.exports = class CarbonWorkspace extends Plugin {
  async onload() {
    this.prefs = { icons: true, dim: false, compact: false, extensions: false, ...await this.loadData() };
    this.addSettingTab(new Preferences(this.app, this));
    this.addCommand({
      id: "toggle-focus", name: "Toggle focus mode",
      hotkeys: [{modifiers:["Mod","Alt","Shift"],key:"F"}],
      callback: () => document.body.classList.toggle("carbon-focus")
    });
    this.registerDomEvent(document, "keydown", e => {
      if (e.key === "Escape" && document.body.classList.contains("carbon-focus") && !e.target.closest?.(".cm-vimMode") && !e.defaultPrevented && !document.querySelector(".modal-container,.menu,.suggestion-container")) {
        document.body.classList.remove("carbon-focus");
      }
    });
    this.registerMarkdownPostProcessor(el => {
      for (const code of el.querySelectorAll("pre > code[class*='language-']")) {
        const lang = [...code.classList].find(c => c.startsWith("language-"));
        if (lang) code.parentElement.dataset.carbonLanguage = lang.slice(9);
      }
    });
    this.app.workspace.onLayoutReady(() => {
      this.apply();
      this.registerEvent(this.app.workspace.on("layout-change", () => this.watchExplorer()));
      this.watchExplorer();
    });
    this.register(() => {
      this.observer?.disconnect();
      document.body.classList.remove("carbon-focus", ...options.map(([k]) => "carbon-" + k));
      document.querySelectorAll(".carbon-file-icon").forEach(e => e.remove());
      document.querySelectorAll("[data-carbon-language]").forEach(e => delete e.dataset.carbonLanguage);
    });
  }

  apply() {
    for (const [key] of options) document.body.classList.toggle("carbon-" + key, this.prefs[key]);
    this.decorate(document);
  }

  watchExplorer() {
    const tree = document.querySelector(".nav-files-container");
    if (tree === this.tree) return;
    this.observer?.disconnect();
    this.tree = tree;
    if (!tree) return;
    this.decorate(tree);
    this.observer = new MutationObserver(records => {
      for (const r of records) {
        if (r.type === "attributes") this.decorate(r.target);
        for (const el of r.addedNodes) {
          if (el.nodeType === 1 && !el.classList.contains("carbon-file-icon")) this.decorate(el);
        }
      }
    });
    this.observer.observe(tree, {childList:true, subtree:true, attributes:true, attributeFilter:["data-path"]});
  }

  decorate(root) {
    const selector = ".nav-file-title[data-path]";
    const rows = root.matches?.(selector) ? [root] : root.querySelectorAll(selector);
    for (const row of rows) {
      let icon = row.querySelector(":scope > .carbon-file-icon");
      if (!this.prefs.icons) { icon?.remove(); continue; }
      const name = iconFor(row.dataset.path);
      if (icon?.dataset.icon === name) continue;
      if (!icon) {
        icon = document.createElement("span");
        icon.className = "carbon-file-icon";
        icon.setAttribute("aria-hidden", "true");
        row.prepend(icon);
      }
      icon.dataset.icon = name;
      setIcon(icon, name);
    }
  }
};
