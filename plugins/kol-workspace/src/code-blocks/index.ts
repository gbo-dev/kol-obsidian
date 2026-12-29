import type { Plugin } from "obsidian";
import { bar } from "./toolbar";
export function registerCodeBlocks(plugin: Plugin) {
  plugin.registerMarkdownPostProcessor((el) => {
    if (el.closest(".markdown-source-view")) return;
    for (const code of el.querySelectorAll("pre > code")) {
      const pre = code.parentElement!;
      if (
        pre.closest(".kol-block,.mod-frontmatter") ||
        pre.classList.contains("frontmatter")
      )
        continue;
      const lang = [...code.classList, ...pre.classList].find((c) =>
        c.startsWith("language-"),
      );
      const box = el.ownerDocument.createElement("div");
      box.className = "kol-block";
      pre.before(box);
      box.append(
        bar(
          el.ownerDocument,
          lang?.slice(9) || "Text",
          () => code.textContent ?? "",
          true,
          (wrapped) => box.classList.toggle("kol-nowrap", !wrapped),
        ),
        pre,
      );
    }
  });
  plugin.register(() =>
    document.querySelectorAll(".kol-block").forEach((box) => {
      const pre = box.querySelector("pre");
      if (pre) box.replaceWith(pre);
    }),
  );
}
