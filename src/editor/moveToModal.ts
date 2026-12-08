/* The picker for "move to": every heading and list item in the file,
 * fuzzy-searchable, each row indented by its depth. It decides nothing;
 * it hands the chosen line to the operation. */
import { FuzzySuggestModal } from 'obsidian';
import type { App, FuzzyMatch } from 'obsidian';
import { INK_PLUGIN_ATTR, PLUGIN_ID } from '../constants';
import type { MoveTarget } from '../moveTo';

/* Obsidian's own suggester foot, the quiet key hints of the suite (ICOR kit
   1.3.0, ICOR-33): at most three, the most used first, a word or two each. */
export const MOVE_TO_INSTRUCTIONS = [
  { command: '↑↓', purpose: 'to choose' },
  { command: '↵', purpose: 'to move' },
  { command: 'esc', purpose: 'to cancel' },
];

export class MoveToModal extends FuzzySuggestModal<MoveTarget> {
  constructor(
    app: App,
    private readonly targets: MoveTarget[],
    private readonly onChoose: (target: MoveTarget) => void,
  ) {
    super(app);
    this.setPlaceholder('Move the item under...');
    /* INKLINER (2 Dec 2026): keyboard first, and the keys are shown, in
       Obsidian's own quiet instruction row under the list. */
    this.setInstructions(MOVE_TO_INSTRUCTIONS);
    this.modalEl.addClass('icor-outliner-move-to');
    this.modalEl.setAttr(INK_PLUGIN_ATTR, PLUGIN_ID);
  }

  getItems(): MoveTarget[] {
    return this.targets;
  }

  getItemText(target: MoveTarget): string {
    return target.text;
  }

  override renderSuggestion(match: FuzzyMatch<MoveTarget>, el: HTMLElement): void {
    super.renderSuggestion(match, el);
    el.addClass('icor-outliner-move-target');
    if (match.item.kind === 'heading') el.addClass('icor-outliner-move-target-heading');
    else el.addClass('icor-outliner-move-target-item');
    el.setCssProps({ '--icor-outliner-depth': String(match.item.depth - 1) });
  }

  onChooseItem(target: MoveTarget): void {
    this.onChoose(target);
  }
}
