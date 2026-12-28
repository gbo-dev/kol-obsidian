import type { Text } from "@codemirror/state";

export interface Fence {
  start: number;
  end: number;
  from: number;
  lang: string;
  columns: number;
}

// Only decorate complete top-level fences. Keep the underlying text editable.
export function* fences(doc: Text): Generator<Fence> {
  let open: (Omit<Fence, "end"> & { marker: string }) | undefined;
  let number = 0,
    from = 0;
  for (const text of doc.iterLines()) {
    number++;
    if (!open) {
      const match = /^ {0,3}(`{3,}|~{3,})\s*([^\s`]*)/.exec(text);
      if (match)
        open = {
          marker: match[1],
          lang: match[2],
          start: number,
          from,
          columns: 0,
        };
    } else if (
      text.trim().startsWith(open.marker) &&
      /^ {0,3}(`+|~+)\s*$/.test(text)
    ) {
      const { start, from, lang, columns } = open;
      yield { start, from, lang, columns, end: number };
      open = undefined;
    } else {
      open.columns = Math.max(open.columns, text.replace(/\t/g, "    ").length);
    }
    from += text.length + 1;
  }
}
