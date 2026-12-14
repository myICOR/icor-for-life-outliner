# Changelog

All notable changes to ICOR Outliner. Versions follow [Semantic Versioning](https://semver.org/).

## [2.0.3] - 2026-12-14

- The Tab and Enter settings explain how nested lines behave and how to restore the usual keys.

## [2.0.2] - 2026-12-11

- **Backspace takes a bullet away.** At the start of a bullet, Backspace now removes the bullet and keeps your text, as in every outliner; press it again and the line joins the one above. An empty bullet loses its marker and leaves an empty line. On a task the checkbox goes first, then the bullet. Before, Backspace there did nothing, so a bullet could never become plain text again.

## [2.0.1] - 2026-12-08

- ICOR kit 1.15.0: clean for the directory's source and CSS scan (Obsidian's createEl, no unnecessary type assertions, no text-decoration-color, clip-path, column-gap or :has in the settings look); nothing behaves differently

## [2.0.0] - 2026-12-08

- **The ICOR for Life 3.0 launch version.** Outliner is rebuilt for the ICOR kit and the INKLINERL design, and works with inline objects in every note and the Context sidebar across the suite. Nothing in your notes, settings or data changes.

## [1.0.1] - 2026-11-30

### Changed
- The README has a section on the ICOR for Life suite: what each plugin does, where to get it, and that they work best together.
- The description starts with what you do with it, as the Obsidian Community directory asks.

## [1.0.0] - 2026-11-30

The first public release under the PolyForm Shield License 1.0.0 (see `LICENSE`).

ICOR Outliner makes lists behave like an outline: indent, outdent and move a bullet together with everything under it, Enter that knows about children, a cursor that stays out of the bullet, and a select-all that climbs. Part of the ICOR for Life suite.

Versions before 1.0.0 were published under earlier licences and stay under them: the MIT License from 0.2.0, and the ICOR for Life Source-Available License (Code) v1.0 before that. Their history is not part of this repository.
