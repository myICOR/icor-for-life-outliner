/* The settings tab, on the ICOR kit's settings page (src/icor-kit), drawn
 * from the table in definitions.ts. Page order: the header; a banner while
 * Obsidian's Fold indent is off, with a button that turns it on; Start here;
 * Shortcuts; the key table; Advanced, folded and last.
 *
 * Obsidian 1.13+ (the floor, manifest.json) draws a tab that declares
 * getSettingDefinitions() from them and indexes only them for its settings
 * search; display() is never called. Since 1.2.2 (ICOR kit 1.1.4,
 * searchableSettings) the tab declares both: first one definition that
 * draws the kit's page (drawPage, which never empties the tab), then every
 * setting the page shows under the same name and subline, with Obsidian's
 * control on the same key, written through set() as the page writes it. In
 * the tab only the page shows; the search lists Obsidian's rows.
 *
 * Settings code draws through the element (el.doc, el.win), never the global
 * document or window: Obsidian 1.16 draws phone settings in a document of
 * their own. A change of shortcut set swaps the keymap in every open editor,
 * gives Obsidian the definitions again (update()) and draws the page again,
 * so the key table and the search's taken-key rows follow it. */
import { FuzzySuggestModal, Menu, Modal, Platform, PluginSettingTab, Setting, setIcon, setTooltip } from 'obsidian';
import type { App } from 'obsidian';
import type OutlinerPlugin from '../main';
import {
  advanced, banner, chordCaps, group, header, keyTable, obsidianTabButton, searchableSettings, select, setRow, settingsPage, toggleRow, useObsidian,
} from '../icor-kit/settings';
import type { KitObsidian, KitSetting } from '../icor-kit/settings';
import { COPY, PLUGIN_LINKS, keyRows, rowsIn, searchRows, settingKeys, takenCopy, takenKeys } from './definitions';
import type { ControlRow } from './definitions';
import { normaliseSettings } from './model';
import type { OutlinerSettings } from './model';
import { PLUGIN_ID } from '../constants';

useObsidian({ Setting, Modal, setIcon, setTooltip, Menu, Platform, FuzzySuggestModal: FuzzySuggestModal as unknown as KitObsidian['FuzzySuggestModal'] });

/* Obsidian's own editor settings, as far as the banner reads and writes
   them. vault.getConfig and setConfig are what Obsidian's Editor tab itself
   uses (its default getControlValue / setControlValue); a change reaches
   every open editor at once. */
interface VaultConfig {
  getConfig?(key: string): unknown;
  setConfig?(key: string, value: unknown): void;
}

/* Is Obsidian's "Fold indent" on? Unknown counts as on (its default), so the
   banner never shows by mistake. */
export function foldIndentOn(app: App): boolean {
  const v = (app.vault as unknown as VaultConfig).getConfig?.('foldIndent');
  return v !== false;
}

export class OutlinerSettingsTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: OutlinerPlugin) {
    super(app, plugin);
  }

  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search (ICOR kit 1.1.4). */
  override getSettingDefinitions(): ReturnType<PluginSettingTab['getSettingDefinitions']> {
    const mac = Platform.isMacOS;
    const rows = searchRows(this.plugin.settings.scheme, mac, Platform.isDesktop, (c) => chordCaps(c, mac));
    return searchableSettings(this, { name: COPY.head.title, draw: (el: HTMLElement) => this.drawPage(el), rows }) as ReturnType<PluginSettingTab['getSettingDefinitions']>;
  }

  override getControlValue(key: string): unknown {
    return (this.plugin.settings as unknown as Record<string, unknown>)[key];
  }

  /* A change from a search result, through set(), as the page's controls write it. */
  override async setControlValue(key: string, value: unknown): Promise<void> {
    if ((settingKeys() as string[]).includes(key)) await this.set(key as keyof OutlinerSettings, value);
  }

  /* The page again, in place: Obsidian's rows for the search stay in the tab. */
  redraw(): void {
    const el = this.containerEl;
    Array.from(el.children).find((c) => c.classList.contains('ik-set'))?.remove();
    this.drawPage(el);
  }

  /* Definitions again (the search's taken-key rows follow the set), then the page. */
  private refresh(): void {
    this.update();
    this.redraw();
  }

  /* The page, into the tab (never emptying it: on Obsidian 1.13+ its own rows for the search are there too). */
  drawPage(containerEl: HTMLElement): void {
    const page = settingsPage(containerEl, PLUGIN_ID);
    const mac = Platform.isMacOS;
    const desktop = Platform.isDesktop;
    const s = this.plugin.settings;

    header(page, { ...COPY.head, icon: 'list-tree', place: 'var(--ik-place-control, var(--color-green))', version: this.plugin.manifest.version, links: PLUGIN_LINKS });

    if (!foldIndentOn(this.app)) {
      banner(page, { text: COPY.banner.text, icon: 'fold-vertical', action: { label: COPY.banner.action, run: () => this.turnOnFoldIndent() } });
    }

    const start = group(page, COPY.start);
    for (const row of rowsIn('start', desktop)) this.control(start.body, row, s);

    const shortcuts = group(page, { name: COPY.shortcuts.name, lede: COPY.shortcuts.lede, info: COPY.shortcuts.info });
    obsidianTabButton(shortcuts.head, { app: this.app, tab: 'hotkeys', label: COPY.openHotkeys, filter: this.plugin.manifest.name }).classList.add('icor-outliner-head-action');
    for (const row of rowsIn('shortcuts', desktop)) this.control(shortcuts.body, row, s);
    for (const t of takenKeys(s.scheme, mac)) {
      const r = setRow<Setting>(shortcuts.body, takenCopy(t, (c) => chordCaps(c, mac)));
      obsidianTabButton(r, { app: this.app, tab: 'hotkeys', label: COPY.openHotkeys, filter: t.takenBy });
    }

    const keys = group(page, { name: COPY.keys.name, info: COPY.keys.info, ...(s.scheme === 'none' ? { lede: COPY.noScheme } : {}) });
    keyTable(keys.body, { rows: keyRows(s.scheme, mac) });

    const adv = advanced(page, { pluginId: PLUGIN_ID, sub: COPY.advanced.sub });
    const folds = group(adv.body, COPY.folds);
    for (const row of rowsIn('advanced', desktop).filter((r) => r.key === 'foldMarkers')) this.control(folds.body, row, s);
    const logs = group(adv.body, COPY.logs);
    for (const row of rowsIn('advanced', desktop).filter((r) => r.key === 'debug')) this.control(logs.body, row, s);
  }

  /* One setting's row: a toggle, or a select with the kit's chevron. */
  private control(body: HTMLElement, row: ControlRow, s: OutlinerSettings): void {
    const value = (s as unknown as Record<string, unknown>)[row.key];
    if (row.type === 'toggle') {
      toggleRow<Setting>(body, { ...row.copy, value: value === true, onChange: (v) => this.set(row.key, v) });
      return;
    }
    const r = setRow<KitSetting>(body, row.copy);
    select(r, { options: row.options, value: String(value), label: row.copy.name, onChange: (v) => this.set(row.key, v) });
  }

  /* Writes one setting through the normaliser, the only way a value reaches
     data.json; a new shortcut set is applied to every editor at once. */
  async set(key: keyof OutlinerSettings, value: unknown): Promise<void> {
    this.plugin.settings = normaliseSettings({ ...this.plugin.settings, [key]: value });
    await this.plugin.saveSettings();
    if (key === 'scheme') {
      this.plugin.applyScheme();
      this.refresh();
    }
  }

  /* The banner's one button: turns Obsidian's Fold indent on, as its Editor
     tab would, and draws the page again without the banner. Without the
     config call (a future Obsidian), it opens the Editor tab instead. */
  private turnOnFoldIndent(): void {
    const vault = this.app.vault as unknown as VaultConfig;
    if (vault.setConfig) {
      vault.setConfig('foldIndent', true);
      this.refresh();
      return;
    }
    const setting = (this.app as unknown as { setting?: { openTabById?(id: string): unknown } }).setting;
    setting?.openTabById?.('editor');
  }
}
