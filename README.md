# ICOR Outliner

**Beta.** ICOR for Life 3.0 is in beta: it shows how the ICOR methodology works in Obsidian, and it will change as we learn. An update can bring breaking changes; before a breaking update touches your notes, ICOR for Life tells you what changes, makes a backup and waits for your OK.

**Works best with the ICOR for Life folder.** ICOR Outliner is part of the ICOR for Life suite, and it is built for the free ICOR for Life folder: the scaffold with the folders, the schema, the templates and the AI instructions the plugins share. Get it at [myicor.com/obsidian](https://myicor.com/obsidian). In a vault without that folder, some features won't find what they expect, and things may not work as this README describes.

**Move a thought without retyping it.**

In plain Obsidian, indenting a bullet leaves its children behind. So you stop
restructuring, and an outline you cannot restructure is an outline you stop
improving. This makes a bullet move with everything under it.

Part of the [ICOR for Life](https://myicor.com/obsidian) suite.

## What it is for

Thinking is rearranging. You write six bullets, then realise the fourth is
really a child of the second, and the last two belong at the top.

If that costs you a cut, a paste and a re-indent, you will not do it, and the
outline stays in the order you happened to think of things. If it costs one
keystroke, you will do it constantly, and the outline ends up in the order
that is actually true.

Use it for course outlines, video scripts, meeting agendas, project plans:
anything where the shape matters as much as the words.

## Getting started

Enable it and start typing a list. Tab and Shift-Tab now take children with
them. That is most of the value, and there is nothing to configure.

When you want more, open the settings and pick a **shortcut set**: ICOR (like
Tana) or like Heptabase, depending on which you already have in your fingers.
If you prefer Obsidian's own hotkeys, pick None and bind what you like.

Folding needs Obsidian's own Fold indent setting. While it is off, the
settings page says so at the top, with a button that turns it on.

## What changes

- **Tab and Shift-Tab** move the whole item, children included.
- **Enter** knows whether an item has children, so a new bullet lands where
  you meant it.
- **Backspace, Delete and the arrows** keep the cursor in the content rather
  than stranding it before the bullet.
- **Shift-Up and Shift-Down** select whole items instead of half a line.
- **Select all** climbs: first the item, then the list, then the note.
- **Fold, move, delete, duplicate and mark** an item from the keyboard.
- **Drag a bullet** on desktop and its children come along.

Thirteen commands carry the same behaviour into the command palette and the
mobile toolbar, so you can bind any of them yourself.

**It changes how keys behave, not how lists look.** Bullets, indent guides and
fold chevrons stay your theme's. The one exception: a folded item's bullet is a
quiet grey ring, so you can see it holds more without it shouting.

## Settings

**Start here**: whether Tab moves the whole item, whether Enter knows about
children, whether select-all climbs, whether Shift-Up and Shift-Down take
whole items, whether dragging is on, and whether the cursor is kept in the
content. Each can be switched off on its own if it fights a habit you already
have.

**Shortcuts**: the shortcut set, and a button that opens Obsidian's Hotkeys
filtered to the Outliner, where any key can be changed. Under it, a table of
every key the set binds, each as one key cap.

**Advanced**, folded: one option writes a small marker into your file so that
folded sections survive a reinstall or a move to another machine. It is off by
default, because it is the only setting that changes your file at all. And
debug logging.

## What it touches

- **The note you are typing in**, through the editor's own API, one edit per
  key press, so undo stays one step per key.
- **Nothing else in your vault.** The one exception is the fold marker above,
  and only when you switch it on.

**It makes no network connection, reads no file and starts no process.**
`SECURITY.md` names the exact file behind every claim.

## Good to know

- **Desktop and mobile.** Dragging is desktop only and the setting hides
  itself on mobile.
- **Whitespace is left exactly as you wrote it.** The plugin never reformats a
  list you did not touch.
- **If you run another outliner plugin**, switch one of them off. Two plugins
  answering the same key press will disagree.
- **A few keys belong to Obsidian first** and cannot be taken; the settings
  page names them, with the free key that works now and a button to Hotkeys.
- **Beta.** If something looks off, open an issue.

## Support

What myICOR supports: the plugin as published in a tagged release, on the
current version, installed from that release. Bugs go to this repo's issues,
security reports to the process in `SECURITY.md`.

What the community maintains: anything marked community-maintained, including
community source adapters. We review it before it is merged. We do not support
it, we cannot promise it keeps working, and it can be disabled or removed in
any release.

What is yours: your own changes, your fork, your local patch. Please reproduce
the problem on a clean install of the current release before reporting it.

## Part of the ICOR for Life suite

ICOR Outliner is one of the plugins of [ICOR for Life](https://myicor.com/obsidian): your life and work in Obsidian as plain markdown, organised by ICOR (Input, Control, Output, Refine). Each plugin works on its own. Together they work best, because they share one structure for your notes, one look and one place for your AI.

- [ICOR Objects](https://github.com/myICOR/icor-for-life-objects): your notes as connected objects, each of the right type in its folder.
- [ICOR Journal](https://github.com/myICOR/icor-for-life-journal): your journal entries as a calm journal you can browse.
- [ICOR Planner](https://community.obsidian.md/plugins/icor-for-life-planner): your week on one board, with tasks, starred email and calendars.
- [ICOR Agents](https://community.obsidian.md/plugins/icor-for-life-chat): a chat panel and bots that work from your vault.
- [ICOR Connect](https://community.obsidian.md/plugins/icor-for-life-connect): your myICOR membership inside your vault.
- [ICOR Canvases](https://community.obsidian.md/plugins/icor-for-life-canvases): ink, nested canvases, and where every note sits on them.
- [ICOR Focus](https://community.obsidian.md/plugins/icor-for-life-focus): a map of where your attention goes.
- **ICOR Outliner** (this plugin): lists that behave like an outline.
- [ICOR PDF Annotation](https://community.obsidian.md/plugins/icor-for-life-pdf-annotation): highlights on a PDF as notes in your vault.
- [ICOR Scratchpad](https://community.obsidian.md/plugins/icor-for-life-scratchpad): a floating scratchpad behind a shortcut you pick.
- [ICOR SQLite Viewer](https://github.com/myICOR/icor-for-life-sqlite-viewer): the SQLite databases in your vault, read-only, with dashboards.
- [ICOR Terminal](https://community.obsidian.md/plugins/icor-for-life-terminal): a real terminal inside your vault.
- [ICOR Interface](https://community.obsidian.md/plugins/icor-for-life-interface): the vault's look in one place, drawn by the INKLINE theme.

They are made for the ICOR for Life vault, which sets up the folders, the note types and the AI they share. Get it, and learn the ICOR way, at [myicor.com/obsidian](https://myicor.com/obsidian).

## Licence

Source available, not open source: this plugin is under the [PolyForm Shield License 1.0.0](LICENSE), held by Paperless Movement, S.L. (myICOR).

In plain words:

- **Use it for anything**: privately, at work, in your business, free of charge.
- **Change it** for your own use, and share your changes with the people you help.
- **Don't build a competing product or service on it**: no plugin, app, suite, course or coaching service, free or paid, that does what ICOR for Life or myICOR does. Coaching and setting up ICOR for Life for others is part of the myICOR membership.

Versions released before 0.2.3 stay under the MIT License, as they were published.
Releases before 0.2.0 stay under the ICOR for Life Source-Available License (Code) v1.0 they were published with.

The licence covers the code only. "ICOR", "ICOR for Life", "myICOR" and
"Paperless Movement" are trademarks of Paperless Movement, S.L.; a fork needs
its own plugin id and name. See `TRADEMARK.md`.

Contributions are welcome as pull requests under the same terms as the project, the PolyForm Shield License 1.0.0, with a DCO sign-off on every commit. See `CONTRIBUTING.md`.

Bundled third-party components keep their own licences and are not under this licence; see
`THIRD-PARTY-NOTICES.md`.
