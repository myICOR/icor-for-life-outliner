/* Folded items: a quiet ring, not the accent (INKLINER, ICOR for Life 3.0).
 *
 * Obsidian draws a folded item's bullet in `--list-marker-color-collapsed`,
 * which is the theme's accent, so a fold showed as a filled marker dot. The
 * plugin puts one class on the body of every window it runs in; styles.css
 * turns the folded bullet into a ring in 70% grey under that class. The
 * class comes off again when the plugin unloads, so the theme's look
 * returns untouched. */
export const CALM_FOLDS_CLASS = 'icor-outliner-calm-folds';

export interface CalmFoldsBody {
  addClass(cls: string): void;
  removeClass(cls: string): void;
}

export interface CalmFoldsHost {
  /* Calls `listener` with each pop-out window's document as it opens. */
  onWindowOpen(listener: (doc: { body: CalmFoldsBody }) => void): void;
  /* Runs `cleanup` when the plugin unloads. */
  onUnload(cleanup: () => void): void;
}

export function calmFolds(host: CalmFoldsHost, mainDoc: { body: CalmFoldsBody }): void {
  const bodies = new Set<CalmFoldsBody>();
  const mark = (doc: { body: CalmFoldsBody }): void => {
    doc.body.addClass(CALM_FOLDS_CLASS);
    bodies.add(doc.body);
  };
  mark(mainDoc);
  host.onWindowOpen(mark);
  host.onUnload(() => {
    for (const body of bodies) body.removeClass(CALM_FOLDS_CLASS);
    bodies.clear();
  });
}
