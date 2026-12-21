/** Assembles the documentation site in `docs/dist` from the built package in `dist`. */
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const docsDir = import.meta.dirname;
const themesDir = path.join(docsDir, '../dist/themes');
const outDir = path.join(docsDir, 'dist');

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir);

for (const file of ['index.html', 'styles.css', 'app.mjs', 'favicon.ico']) {
	cpSync(path.join(docsDir, file), path.join(outDir, file));
}

const themes = readdirSync(themesDir, { withFileTypes: true })
	.filter((entry) => entry.isDirectory())
	.map((entry) => entry.name)
	.sort();

for (const theme of themes) {
	cpSync(path.join(themesDir, theme, 'cssVars'), path.join(outDir, 'themes', theme, 'cssVars'), {
		recursive: true,
	});
}

writeFileSync(path.join(outDir, 'themes.json'), JSON.stringify(themes));
