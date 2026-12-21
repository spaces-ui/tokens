import path from 'node:path';
import { fileURLToPath } from 'node:url';

import fs from 'fs-extra';

import {
	writeCssVarsJsUtils,
	writeCssVarsSourceFile,
	writeCssVarsSourceMediaFile,
	writeDocsFiles,
	writeJsonFile,
	writeStructJsonFile,
	writeStyleFiles,
	writeTsFile,
} from '../build/compilers/index.ts';
import { expandAll } from '../build/expandTheme.ts';
import { themes } from '../themeDescriptions/index.ts';
import { processCustomMedia } from './themeProcessors/customMedia/customMedia.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');

console.log('Removing the dist folder...');
export const DIST_PATH: string = `${ROOT_DIR}/dist`;
export const rmDist = (): void => fs.rmSync(DIST_PATH, { recursive: true, force: true });

rmDist();

console.log('done\n');

console.log('Creating the dist folder...');
fs.mkdirSync(DIST_PATH);
const THEMES_PATH_DIST: string = path.resolve(DIST_PATH, 'themes');
fs.mkdirSync(THEMES_PATH_DIST);
console.log('done\n');

console.log('Copying the src/interfaces directory...');
const INTERFACES_PATH_SOURCE = path.resolve(ROOT_DIR, 'src/interfaces');
const INTERFACES_PATH_DIST = path.resolve(DIST_PATH, 'interfaces');
fs.copySync(INTERFACES_PATH_SOURCE, INTERFACES_PATH_DIST);
console.log('done\n');

console.log('Compiling themes...\n');

const expandedThemes = themes.map(expandAll);
const expandedThemesMap: Record<
	string,
	{
		theme: (typeof expandedThemes)[0]['theme'];
		pixelifyTheme: (typeof expandedThemes)[0]['pixelifyTheme'];
		cssVarsThemeWide: (typeof expandedThemes)[0]['cssVarsThemeWide'];
		cssVarsTheme: (typeof expandedThemes)[0]['cssVarsTheme'];
		pseudoThemeCssVars: (typeof expandedThemes)[0]['pseudoThemeCssVars'];
	}
> = {};

for (const expandedThemeObject of expandedThemes) {
	expandedThemesMap[expandedThemeObject.theme.themeName] = expandedThemeObject;
}

console.log('Built theme objects from theme descriptions\n');

expandedThemes.forEach((expandedThemeObject) => {
	console.log('\n----------\n');

	const { theme, pixelifyTheme, cssVarsThemeWide, cssVarsTheme, pseudoThemeCssVars } =
		expandedThemeObject;

	const { themeName, themeInheritsFrom } = theme;

	const themeObjectBase =
		themeName === themeInheritsFrom ? undefined : expandedThemesMap[themeInheritsFrom];

	const pixelifyThemeBase = themeObjectBase?.pixelifyTheme;

	console.log(`Working on theme ${themeName}\n`);

	console.log('Creating the theme directory...');
	const themePath = path.resolve(THEMES_PATH_DIST, themeName);
	fs.mkdirSync(themePath);

	console.log('\nCompiling regular root themes');

	writeJsonFile(themePath, theme, 'root');
	writeStructJsonFile(themePath, theme, 'root');
	writeTsFile(themePath, theme, 'root');
	writeStyleFiles(themePath, pixelifyTheme);
	writeDocsFiles(themePath, theme);

	console.log('done\n');

	console.log('\nCompiling regular css vars themes');

	console.log('Creating theme directories...');
	const cssVarsPath = path.resolve(themePath, 'cssVars');
	fs.mkdirSync(cssVarsPath);

	const cssVarsDeclarationsPath = path.resolve(cssVarsPath, 'declarations');
	fs.mkdirSync(cssVarsDeclarationsPath);

	writeCssVarsSourceFile(
		cssVarsDeclarationsPath,
		pixelifyTheme,
		cssVarsThemeWide,
		pixelifyThemeBase,
	);
	writeCssVarsJsUtils(cssVarsDeclarationsPath, cssVarsThemeWide);
	writeCssVarsSourceMediaFile(cssVarsDeclarationsPath, cssVarsThemeWide);

	console.log('compiling theme objects that use css variables');

	const cssVarsThemesPath = path.resolve(cssVarsPath, 'theme');
	fs.mkdirSync(cssVarsThemesPath);

	writeJsonFile(cssVarsThemesPath, cssVarsTheme as any, 'cssVars');
	writeTsFile(cssVarsThemesPath, cssVarsTheme as any, 'cssVars', themeName);

	const cssVarsThemesPathFallbacks = path.resolve(cssVarsThemesPath, 'fallbacks');
	fs.mkdirSync(cssVarsThemesPathFallbacks);
	const pseudoForStyles = {
		...JSON.parse(JSON.stringify(pseudoThemeCssVars)),
		...processCustomMedia(theme as any),
	};
	writeStyleFiles(cssVarsThemesPathFallbacks, pseudoForStyles);

	console.log('done\n');
});

console.log('copying files to dist');

fs.mkdirSync(path.resolve(DIST_PATH, 'utils'));
fs.mkdirSync(path.resolve(DIST_PATH, 'themeDescriptions'));
fs.mkdirSync(path.resolve(DIST_PATH, 'utils/common'));
fs.mkdirSync(path.resolve(DIST_PATH, 'build'));
fs.mkdirSync(path.resolve(DIST_PATH, 'build/themeProcessors'));
fs.mkdirSync(path.resolve(DIST_PATH, 'build/helpers'));
fs.mkdirSync(path.resolve(DIST_PATH, 'build/compilers'));

[
	{ in: '.npmignore' },
	{ in: '.gitignore' },
	{ in: '.npmrc' },
	{ in: 'README.md' },
	{ in: 'README.uk.md' },
	{ in: 'LICENSE' },
	{
		in: 'src/themeDescriptions/descriptions.ts',
		out: 'utils/descriptions.ts',
	},
	{
		in: 'src/build/themeProcessors',
		out: 'build/themeProcessors',
	},
	{
		in: 'src/build/helpers',
		out: 'build/helpers',
	},
	{
		in: 'src/build/compilers',
		out: 'build/compilers',
	},
	{
		in: 'src/build/expandTheme.ts',
		out: 'build/expandTheme.ts',
	},
	{
		in: 'src/build/expandTheme.test.ts',
		out: 'build/expandTheme.test.ts',
	},
	{
		in: 'src/themeDescriptions/common',
		out: 'utils/common',
	},
	{
		in: 'src/themeDescriptions/base',
		out: 'themeDescriptions/base',
	},
	{
		in: 'src/themeDescriptions/base/paradigm.ts',
		out: 'themeDescriptions/base/paradigm.ts',
	},
].forEach((fileName) => {
	const outFileName = fileName.out ?? fileName.in;
	console.log(`${fileName.in} -> dist/${outFileName}`);
	const fileSourcePath = path.resolve(ROOT_DIR, fileName.in);
	const fileDestPath = path.resolve(DIST_PATH, outFileName);
	const fileSourceStat = fs.statSync(fileSourcePath);

	if (fileSourceStat.isFile()) {
		// Some import paths in the files need to be replaced

		const contentSource = fs.readFileSync(fileSourcePath, 'utf-8');

		const contentDest = contentSource.replace(/..\/common/g, `../../utils/common`);

		fs.writeFileSync(fileDestPath, contentDest);
	} else {
		// Copy everything else as is

		fs.copySync(fileSourcePath, fileDestPath);
	}
});

console.log('done\n');

console.log('writing a correct package.json');
const packageJsonObject = fs.readJSONSync(`${ROOT_DIR}/package.json`);
delete packageJsonObject.scripts.prepublishOnly;
fs.writeFileSync(
	`${DIST_PATH}/package.json`,
	JSON.stringify(packageJsonObject, null, '  '),
	'utf-8',
);

console.log('done\n');
