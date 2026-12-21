import { spacesWebTheme, spacesWebThemeDark } from '../themeDescriptions/themes/spacesWeb/index.ts';
import { spacesIOSTheme, spacesIOSThemeDark } from '../themeDescriptions/themes/spacesIOS/index.ts';
import {
	darkThemeExport as paradigmBaseDark,
	lightTheme as paradigmBase,
} from './base/paradigm.ts';
import { darkTheme as spacesBaseDark, lightTheme as spacesBase } from './base/spaces.ts';

export const themes: unknown[] = [
	paradigmBase,
	paradigmBaseDark,
	spacesBase,
	spacesBaseDark,
	spacesWebTheme,
	spacesWebThemeDark,
	spacesIOSTheme,
	spacesIOSThemeDark,
];
