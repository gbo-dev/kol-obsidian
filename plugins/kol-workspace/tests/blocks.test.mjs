import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// Keep the Obsidian toolbar outside the Markdown processor fixture.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "./toolbar")
      return {
        shortCircuit: true,
        url: "data:text/javascript,export function bar(doc, lang, read) { return { lang, read } }",
      };
    return next(specifier, context);
  },
});
const { registerCodeBlocks } = await import("../src/code-blocks/index.ts");
hooks.deregister();

function processor() {
  let render;
  registerCodeBlocks({
    registerMarkdownPostProcessor(fn) { render = fn; },
    register() {},
  });
  return render;
}

test("editor content is left to Obsidian", () => {
  processor()({
    closest: (selector) => selector === ".markdown-source-view" ? {} : null,
    querySelectorAll: () => assert.fail("scanned editor content"),
  });
});

test("Reading view wraps each block once and preserves the code for copying", () => {
  const render = processor();
  let toolbar, parent;
  const pre = {
    closest: () => parent,
    classList: Object.assign([], { contains: () => false }),
    before(box) { parent = box; },
  };
  const code = { parentElement: pre, classList: ["language-bash"], textContent: "git status\n" };
  const el = {
    closest: () => null,
    querySelectorAll: () => [code],
    ownerDocument: {
      createElement: () => ({
        append(bar, block) {
          assert.equal(block, pre);
          assert.equal(toolbar, undefined);
          toolbar = bar;
        },
      }),
    },
  };
  render(el);
  render(el);
  assert.equal(parent.className, "kol-block");
  assert.equal(toolbar.lang, "bash");
  assert.equal(toolbar.read(), code.textContent);
});
