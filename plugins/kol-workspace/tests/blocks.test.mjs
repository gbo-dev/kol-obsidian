import { test } from "node:test";
import assert from "node:assert/strict";
import { EditorState, Text } from "@codemirror/state";
import { fences } from "../src/code-blocks/fences.ts";
import { remapUnwrapped } from "../src/code-blocks/wrapping.ts";

test("source offsets, language and width survive blank lines and Unicode", () => {
  const doc = Text.of([
    "🎨",
    "",
    "```ts",
    "\t123",
    "",
    "```",
    "~~~shell",
    "echo hello",
    "~~~~",
  ]);
  const blocks = [...fences(doc)];
  assert.deepEqual(
    blocks.map((b) => [b.start, b.end, b.lang, b.columns]),
    [
      [3, 6, "ts", 7],
      [7, 9, "shell", 10],
    ],
  );
  for (const f of blocks) assert.equal(f.from, doc.line(f.start).from);
  assert.equal(
    doc.sliceString(doc.line(4).from, doc.line(6).from),
    "\t123\n\n",
  );
});
test("inner fences and shorter markers stay inside a long fence", () => {
  const doc = Text.of(["````md", "```", "~~~", "````"]);
  assert.deepEqual(
    [...fences(doc)].map((b) => b.end),
    [4],
  );
});
test("empty, indented and unfinished blocks", () => {
  const doc = Text.of(["    ~~~", "~~~", "~~~", "```ts", "unfinished"]);
  assert.deepEqual(
    [...fences(doc)].map((b) => [b.start, b.end, b.columns]),
    [[2, 3, 0]],
  );
});
test("wrap toggles follow edits and disappear when a fence is removed", () => {
  const state = EditorState.create({ doc: "~~~js\nx\n~~~\nplain" });
  const move = state.update({ changes: { from: 0, insert: "Heading\n" } });
  assert.deepEqual(
    [...remapUnwrapped(new Set([1]), state.doc, move.state.doc, move.changes)],
    [2],
  );
  const del = state.update({
    changes: { from: 0, to: state.doc.line(4).from },
  });
  assert.equal(
    remapUnwrapped(new Set([1]), state.doc, del.state.doc, del.changes).size,
    0,
  );
});
