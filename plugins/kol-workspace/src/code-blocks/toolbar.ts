import { setIcon } from "obsidian";
const languages: Record<string, string> = {
  sh: "Shell",
  shell: "Shell",
  shellscript: "Shell",
  bash: "Bash",
  zsh: "Zsh",
  js: "JavaScript",
  javascript: "JavaScript",
  typescript: "TypeScript",
  ts: "TypeScript",
  py: "Python",
  python: "Python",
  json: "JSON",
  html: "HTML",
  css: "CSS",
  toml: "TOML",
  text: "Text",
  plaintext: "Text",
  plain: "Text",
  yaml: "YAML",
  sql: "SQL",
  md: "Markdown",
};

export function bar(
  doc: Document,
  lang: string,
  read: () => string,
  wrapped: boolean,
  toggle: (wrap: boolean) => void,
) {
  const toolbar = doc.createElement("span");
  toolbar.className = "kol-bar";
  toolbar.contentEditable = "false";
  const label = doc.createElement("span");
  label.className = "kol-language";
  label.textContent = languages[lang.toLowerCase()] || lang || "Text";
  const controls = doc.createElement("span");
  controls.className = "kol-actions";
  toolbar.append(label, controls);
  function button(icon: string, title: string) {
    const b = doc.createElement("button");
    b.type = "button";
    b.title = title;
    b.setAttribute("aria-label", title);
    setIcon(b, icon);
    controls.append(b);
    return b;
  }
  const wrap = button("wrap-text", "Wrap code lines");
  wrap.setAttribute("aria-pressed", String(wrapped));
  wrap.onclick = () => {
    wrapped = !wrapped;
    wrap.setAttribute("aria-pressed", String(wrapped));
    toggle(wrapped);
  };
  const copy = button("copy", "Copy code");
  let timer: number | undefined;
  copy.onclick = async () => {
    clearTimeout(timer);
    try {
      await doc.defaultView!.navigator.clipboard.writeText(read());
      setIcon(copy, "check");
      copy.setAttribute("aria-label", "Copied");
    } catch {
      setIcon(copy, "rotate-ccw");
      copy.setAttribute("aria-label", "Copy failed. Retry");
    }
    timer = setTimeout(() => {
      setIcon(copy, "copy");
      copy.setAttribute("aria-label", "Copy code");
    }, 2200);
  };
  return toolbar;
}
