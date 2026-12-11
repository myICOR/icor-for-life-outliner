/* Backspace at the start of the content. On a notes line it joins the line
 * above inside the same item. On the bullet line it takes the marker away
 * and keeps the text, as every outliner does: a task's checkbox goes first
 * (the line stays a bullet), then the bullet itself. The line keeps its
 * indentation, so a nested line becomes a notes line of the item above and
 * a top-level line becomes plain text; a second Backspace then joins it to
 * the line above (the notes rule here, the editor's own outside a list).
 * An empty bullet loses its marker and leaves an empty line. Anywhere else
 * in the line the editor's own Backspace runs. */
import { leadingWhitespace } from '../model';
import type { ListItem, ListTree } from '../model';
import { PASS, UPDATED } from './result';
import type { OpContext, OpResult } from './result';

export function deleteTillPreviousEnd(tree: ListTree, ctx: OpContext): OpResult {
  if (!tree.hasSingleCursor()) return PASS;
  const { item, lineIndex, ch } = tree.selection.head;
  if (ch !== item.lineContentStart(lineIndex, ctx.mode)) return PASS;

  if (lineIndex > 0) {
    const text = item.lines[lineIndex] ?? '';
    const rest = text.slice(leadingWhitespace(text).length);
    const joinCh = item.lineText(lineIndex - 1).length;
    item.lines[lineIndex - 1] = (item.lines[lineIndex - 1] ?? '') + rest;
    item.lines.splice(lineIndex, 1);
    tree.setCursor(item, lineIndex - 1, joinCh);
    return UPDATED;
  }

  return removeMarker(tree, item, ch);
}

/* The caret sits right after the item's marker: after the checkbox, drop
 * the checkbox; after the bullet, drop the bullet (and a checkbox it still
 * has, which means nothing without one). The printer writes the item as its
 * prefix plus its text, so an item with no bullet prints as plain text. */
function removeMarker(tree: ListTree, item: ListItem, ch: number): OpResult {
  const afterBullet = item.indent.length + item.bullet.length + item.bulletGap.length;
  if (item.checkbox && ch > afterBullet) {
    item.checkbox = null;
    item.checkboxGap = '';
    tree.setCursor(item, 0, afterBullet);
    return UPDATED;
  }
  if (item.isEmpty()) item.indent = '';
  item.folded = false;
  item.bullet = '';
  item.bulletGap = '';
  item.checkbox = null;
  item.checkboxGap = '';
  tree.setCursor(item, 0, item.indent.length);
  return UPDATED;
}
