import type { ChangeDesc, Text } from "@codemirror/state";

// Anchor each toggle to its opening fence as lines are added or removed.
export function remapUnwrapped(
  previous: Set<number>,
  before: Text,
  after: Text,
  changes: ChangeDesc,
) {
  const next = new Set<number>();
  for (const n of previous) {
    const pos = before.line(n).from;
    const line = after.lineAt(changes.mapPos(pos, 1));
    if (/^ {0,3}(`{3,}|~{3,})/.test(line.text)) next.add(line.number);
  }
  return next;
}
