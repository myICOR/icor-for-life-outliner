/* The settings page as data: every word a member reads (COPY), which
 * setting sits where (SETTING_ROWS), and the key table (keyRows). The tab
 * (SettingsTab.ts) draws from this on the ICOR kit's settings page, and the
 * tests read it to prove every setting has exactly one row and every word
 * keeps the INKLINER rules: a label of two to four words, a subline of one
 * line (at most 70 characters), an "i" of at most 240, and no jargon
 * outside Advanced or an "i".
 *
 * Page order (INKLINER settings review, Outliner): the header; the Fold
 * indent banner while Obsidian's setting is off; Start here (the behaviour
 * a member notices); Shortcuts (the set, a key that Obsidian already uses,
 * a link to Obsidian's Hotkeys); the key table, folded after 8 rows; and
 * Advanced, folded and last (folds saved in the file, debug logging). The
 * key table is built from src/commandTable.ts and src/editor/schemes.ts,
 * so the page never drifts from what the plugin binds. Text that is no
 * setting ("where to change them", "not rebound here") is a group lede or
 * an "i", never a row. */
import { EDITING_KEYS } from '../commandTable';
import type { Hotkey } from '../commandTable';
import { SCHEME_ACTIONS, SCHEME_IDS, SCHEME_NAMES, schemeTable } from '../editor/schemes';
import type { SchemeAction, SchemeId } from '../editor/schemes';
import type { OutlinerSettings } from './model';
import type { SearchRow } from '../icor-kit/settings';

export interface Copy {
  name: string;
  sub?: string;
  info?: string;
}

export const PLUGIN_LINKS = [
  { label: 'How it works', href: 'https://myicor.com/obsidian' },
  { label: 'What\'s new', href: 'https://github.com/myICOR/icor-for-life-outliner/releases' },
];

/* Every word of the page. */
export const COPY = {
  head: { title: 'Outliner', lede: 'Lists that move like an outline.' },
  banner: { text: 'Folding needs Obsidian\'s Fold indent setting.', action: 'Turn on' },
  start: { name: 'Start here' },
  betterTab: {
    name: 'Tab moves the whole item',
    sub: 'Tab moves nested lines too. Turn off for the normal Tab key.',
  },
  betterEnter: {
    name: 'Enter knows about children',
    sub: 'Enter starts a child. Turn off for the normal Enter key.',
    info: 'An empty item inside another moves out one level instead of doubling. A shortcut in the key table inserts an empty item above.',
  },
  selectAll: {
    name: 'Select all climbs',
    sub: 'Select all picks the item, then its children, then the list.',
    info: 'Each press selects a little more: the item, the item with everything under it, the whole list, then the note.',
  },
  selectItems: {
    name: 'Shift-Up/Down selects whole items',
    sub: 'Selects whole items with everything under them.',
    info: 'Shift-Down adds the next item, Shift-Up the one before. Tab, move, delete, duplicate and done then work on all of them at once.',
  },
  dragDrop: {
    name: 'Drag and drop',
    sub: 'Drag a bullet to move the item and everything under it.',
    info: 'Drop it before or after another item, or onto one to make it the first child. On a computer, with the mouse. Escape cancels.',
  },
  stickCursor: {
    name: 'Keep the cursor in the content',
    sub: 'Where the cursor may stand on a list line.',
    info: 'This also sets what Backspace, Delete and the left arrow do at the start of an item: the cursor stops at the text, and Backspace there takes the bullet away and keeps the text.',
  },
  shortcuts: {
    name: 'Shortcuts',
    lede: 'Keys work inside a list; elsewhere each does what it always did.',
    info: 'Change any key in Obsidian\'s Hotkeys: search for ICOR Outliner. A key set there wins over the set here, in every note.',
  },
  openHotkeys: 'Open Hotkeys',
  scheme: {
    name: 'Shortcut set',
    sub: 'Which keys fold and move list items.',
    info: 'ICOR and Heptabase differ only in the key that duplicates an item. With None, the commands have no keys until you give them some in Hotkeys.',
  },
  keys: {
    name: 'Keys in a list',
    info: 'Tab, Enter and the other editing keys are the same in every set. The switches in Start here turn them on or off; they aren\'t commands, so Hotkeys doesn\'t list them.',
  },
  noScheme: 'No shortcut set: the commands have no keys until you set them in Hotkeys.',
  advanced: { sub: 'Folds saved in the file, and logs' },
  folds: { name: 'Folds' },
  foldMarkers: {
    name: 'Remember folds in the file',
    sub: 'Saves folds in the note, so other devices see them.',
    info: 'Each fold adds a hidden %% fold %% comment at its line end, so folds survive a reinstall and any sync tool. Every fold then changes the file. Saved folds are read either way.',
  },
  logs: { name: 'Logs' },
  debug: {
    name: 'Debug logging',
    sub: 'Writes what each key did to the developer console.',
    info: 'Never the text of a note: only which key ran and why it did nothing.',
  },
} as const;

export type Section = 'start' | 'shortcuts' | 'advanced';

export interface ToggleRow {
  type: 'toggle';
  section: Section;
  key: keyof OutlinerSettings;
  copy: Copy;
  /* Hidden on phones and tablets, where the feature does not exist. */
  desktopOnly?: boolean;
}

export interface SelectRow {
  type: 'select';
  section: Section;
  key: keyof OutlinerSettings;
  copy: Copy;
  options: Array<[string, string]>;
}

export type ControlRow = ToggleRow | SelectRow;

/* Every setting, once, in page order. The keys are data.json's: a row that
   moves only changes where it shows. */
export const SETTING_ROWS: readonly ControlRow[] = [
  { type: 'toggle', section: 'start', key: 'betterTab', copy: COPY.betterTab },
  { type: 'toggle', section: 'start', key: 'betterEnter', copy: COPY.betterEnter },
  { type: 'toggle', section: 'start', key: 'selectAll', copy: COPY.selectAll },
  { type: 'toggle', section: 'start', key: 'selectItems', copy: COPY.selectItems },
  { type: 'toggle', section: 'start', key: 'dragDrop', copy: COPY.dragDrop, desktopOnly: true },
  {
    type: 'select',
    section: 'start',
    key: 'stickCursor',
    copy: COPY.stickCursor,
    options: [['never', 'Anywhere'], ['bullet-only', 'After the bullet'], ['bullet-and-checkbox', 'After the checkbox']],
  },
  { type: 'select', section: 'shortcuts', key: 'scheme', copy: COPY.scheme, options: SCHEME_IDS.map((id) => [id, SCHEME_NAMES[id]]) },
  { type: 'toggle', section: 'advanced', key: 'foldMarkers', copy: COPY.foldMarkers },
  { type: 'toggle', section: 'advanced', key: 'debug', copy: COPY.debug },
];

export function settingKeys(): (keyof OutlinerSettings)[] {
  return SETTING_ROWS.map((r) => r.key);
}

/* The rows of one section on this platform. */
export function rowsIn(section: Section, desktop = true): ControlRow[] {
  return SETTING_ROWS.filter((r) => r.section === section && (desktop || !(r.type === 'toggle' && r.desktopOnly)));
}

/* What each scheme action does, in the few words of the key table. */
export const ACTION_NAMES: Record<SchemeAction, string> = {
  fold: 'Fold the item',
  unfold: 'Unfold the item',
  'collapse-all': 'Fold everything under it',
  'expand-all': 'Unfold everything under it',
  'move-up': 'Move up',
  'move-down': 'Move down',
  'delete-with-subtree': 'Delete with everything under it',
  duplicate: 'Duplicate with everything under it',
  'toggle-done': 'Toggle done',
  'move-to': 'Move to another place',
};

/* A hotkey in the kit's chord notation, "Mod+Shift+Up" (Obsidian's way of
   writing it), which the kit shows as one key cap: ⌘⇧↑ on a Mac, Ctrl+Shift+Up
   elsewhere. */
const KIT_KEYS: Record<string, string> = { ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', ' ': 'Space' };
export function kitChord(hotkey: Hotkey): string {
  return [...hotkey.modifiers, KIT_KEYS[hotkey.key] ?? hotkey.key].join('+');
}

export interface KeyRow {
  name: string;
  keys: string;
}

/* The key table for a scheme on this platform: the scheme's keys first,
   then the editing keys every scheme shares. A key that does not exist on
   this platform (Mod-Backspace is macOS only) has no row. */
export function keyRows(scheme: SchemeId, mac: boolean): KeyRow[] {
  const rows: KeyRow[] = [];
  const table = schemeTable(scheme);
  if (table) for (const action of SCHEME_ACTIONS) rows.push({ name: ACTION_NAMES[action], keys: kitChord(mac ? table[action].mac : table[action].other) });
  for (const k of EDITING_KEYS) {
    for (const key of k.keys) if (key.mac === undefined || key.mac === mac) rows.push({ name: key.name, keys: kitChord(key.hotkey) });
  }
  return rows;
}

export interface TakenKey {
  action: SchemeAction;
  /* the set's key, which Obsidian's own command runs first while it stands */
  keys: string;
  /* the second key the set binds as well, free now */
  alt: string;
  /* Obsidian's command on that key, by the name its Hotkeys page shows */
  takenBy: string;
}

/* The keys of a scheme that one of Obsidian's own default hotkeys takes
   first (INKLINER settings review, U5): the row says so, names the free
   second key, and opens Hotkeys filtered to Obsidian's command. */
export function takenKeys(scheme: SchemeId, mac: boolean): TakenKey[] {
  const table = schemeTable(scheme);
  if (!table) return [];
  const out: TakenKey[] = [];
  for (const action of SCHEME_ACTIONS) {
    const b = table[action];
    if (!b.takenBy || !b.alt) continue;
    out.push({ action, keys: kitChord(mac ? b.mac : b.other), alt: kitChord(mac ? b.alt.mac : b.alt.other), takenBy: b.takenBy.name });
  }
  return out;
}

/* The words of a taken key's row: its label, its subline with the two keys
   as the kit draws them, and its "i". `caps` turns a chord into its key cap. */
export function takenCopy(t: TakenKey, caps: (chord: string) => string): Copy {
  return {
    name: `${ACTION_NAMES[t.action].split(' with ')[0]} key`,
    sub: `${caps(t.alt)} works now; ${caps(t.keys)} once Obsidian lets go of it.`,
    info: `Obsidian's own "${t.takenBy}" uses ${caps(t.keys)} and runs first. Remove that key in Hotkeys and ${caps(t.keys)} works here too.`,
  };
}

/* Every setting the page shows, as Obsidian 1.13+'s settings search lists it
   (ICOR kit 1.1.4, searchableSettings): the same names and sublines, in the
   page's order, the toggles and selects with Obsidian's control on the same
   key, and the taken-key rows of the set by name (their button opens Hotkeys
   on the page). Drag and drop is not listed on a phone, as on the page.
   `caps` turns a chord into its key cap. */
export function searchRows(scheme: SchemeId, mac: boolean, desktop: boolean, caps: (chord: string) => string): SearchRow[] {
  const rows: SearchRow[] = [];
  for (const r of SETTING_ROWS) {
    const control = r.type === 'toggle' ? { type: 'toggle', key: r.key } : { type: 'dropdown', key: r.key, options: Object.fromEntries(r.options) };
    rows.push({ name: r.copy.name, sub: r.copy.sub, control, ...(desktop || !(r.type === 'toggle' && r.desktopOnly) ? {} : { visible: false }) });
    if (r.key === 'scheme') for (const t of takenKeys(scheme, mac)) { const c = takenCopy(t, caps); rows.push({ name: c.name, sub: c.sub }); }
  }
  return rows;
}
