import { remapUnwrapped } from "./wrapping";
import {
  Decoration,
  ViewPlugin,
  WidgetType,
  type EditorView,
  type DecorationSet,
  type ViewUpdate,
} from "@codemirror/view";
import { StateEffect, type Range } from "@codemirror/state";
import { fences } from "./fences";
import { bar } from "./toolbar";
const toggleWrap = StateEffect.define<number>();
class CodeBar extends WidgetType {
  constructor(
    readonly start: number,
    readonly end: number,
    readonly lang: string,
    readonly wrapped: boolean,
  ) {
    super();
  }
  eq(other: CodeBar) {
    return (
      this.start === other.start &&
      this.end === other.end &&
      this.lang === other.lang &&
      this.wrapped === other.wrapped
    );
  }
  toDOM(view: EditorView) {
    return bar(
      view.dom.ownerDocument,
      this.lang,
      () => {
        const doc = view.state.doc;
        return doc.sliceString(
          doc.line(this.start + 1).from,
          doc.line(this.end).from,
        );
      },
      this.wrapped,
      () => view.dispatch({ effects: toggleWrap.of(this.start) }),
    );
  }
}

// Decorate complete top-level fences only. Keep the original text editable.
export const codeTools = ViewPlugin.fromClass(
  class {
    unwrapped = new Set<number>();
    decorations: DecorationSet = Decoration.none;
    constructor(view: EditorView) {
      this.build(view);
    }
    update(update: ViewUpdate) {
      let changed = update.docChanged;
      if (changed && this.unwrapped.size) {
        this.unwrapped = remapUnwrapped(
          this.unwrapped,
          update.startState.doc,
          update.state.doc,
          update.changes,
        );
      }
      for (const tr of update.transactions)
        for (const effect of tr.effects) {
          if (!effect.is(toggleWrap)) continue;
          const n = effect.value;
          if (!this.unwrapped.delete(n)) this.unwrapped.add(n);
          changed = true;
        }
      if (changed) this.build(update.view);
    }
    build(view: EditorView) {
      const doc = view.state.doc,
        ranges: Range<Decoration>[] = [];
      for (const fence of fences(doc)) {
        const i = fence.end;
        const wrapped = !this.unwrapped.has(fence.start);
        ranges.push(
          Decoration.widget({
            widget: new CodeBar(fence.start, i, fence.lang, wrapped),
            side: -1,
          }).range(fence.from),
        );
        if (!wrapped || fence.columns) {
          const deco = Decoration.line({
            class: wrapped ? "kol-wide" : "kol-wide kol-nowrap",
            attributes: {
              style: "--kol-line-width:" + fence.columns + "ch",
            },
          });
          for (let n = fence.start; n <= i; n++)
            ranges.push(deco.range(doc.line(n).from));
        }
      }
      this.decorations = Decoration.set(ranges, true);
    }
  },
  { decorations: (v) => v.decorations },
);
