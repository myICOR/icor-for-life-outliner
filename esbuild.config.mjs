/* Build ICOR Outliner into a single CommonJS main.js for Obsidian, and its
 * styles.css.
 *
 * The plugin is an editor extension. Everything it needs at runtime comes
 * from the host: `obsidian` and the three CodeMirror packages Obsidian
 * exposes to plugins (`@codemirror/state`, `@codemirror/view`,
 * `@codemirror/language`) are external, so main.js carries only this
 * plugin's own code and the ICOR kit's settings page (src/icor-kit).
 *
 * styles.css is made from three parts, in this order: INKLINE's plugin kit
 * (vendor/ik-kit.css, copied from icor-for-life-inkline kit/ik-kit.css and
 * never edited here), the ICOR kit's settings page (src/icor-kit/settings.css,
 * copied by ICOR Objects' kit/sync.mjs, which also copies vendor/ik-kit.css),
 * then the Outliner's own few rules
 * (src/outliner.css: the drop line, the move-to picker, a folded bullet). */
import esbuild from 'esbuild';
import { readFileSync, watch, writeFileSync } from 'node:fs';
import process from 'node:process';

const production = process.argv[2] === 'production';

function stylesText() {
  const kit = readFileSync('vendor/ik-kit.css', 'utf8');
  const settings = readFileSync('src/icor-kit/settings.css', 'utf8');
  const own = readFileSync('src/outliner.css', 'utf8');
  return `${kit.trimEnd()}\n\n${settings.trimEnd()}\n\n${own.trimEnd()}\n`;
}
const styles = () => writeFileSync('styles.css', stylesText());
styles();

const context = await esbuild.context({
  entryPoints: ['src/main.ts'],
  bundle: true,
  outfile: 'main.js',
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  logLevel: 'info',
  treeShaking: true,
  sourcemap: production ? false : 'inline',
  minify: production,
  external: ['obsidian', '@codemirror/state', '@codemirror/view', '@codemirror/language'],
});

if (production) {
  await context.rebuild();
  await context.dispose();
} else {
  await context.watch();
  watch('src/outliner.css', styles);
  watch('src/icor-kit/settings.css', styles);
}
