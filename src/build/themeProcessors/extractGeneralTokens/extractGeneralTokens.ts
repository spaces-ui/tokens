import type { ThemeDescription, ThemeGeneral } from '../../../interfaces/general/index.ts';

/**
 * Processor that returns a new object based on a theme description (ThemeDescription)
 * containing the values shared by Theme and Description
 *
 * In other words, it extracts all tokens that belong to ThemeGeneral
 *
 */
export function extractGeneralTokens<TD = ThemeDescription, TG = ThemeGeneral>(
	themeDescription: TD,
): TG {
	const copyDescription: any = JSON.parse(JSON.stringify(themeDescription));
	const tokens = Object.keys(themeDescription);

	// Expand function tokens
	for (const token of tokens) {
		const tokenValue = themeDescription[token];

		if (typeof tokenValue === 'function') {
			copyDescription[token] = tokenValue;
		}
	}

	for (const token of tokens) {
		const tokenValue = copyDescription[token];

		if (typeof tokenValue === 'function') {
			copyDescription[token] = tokenValue(copyDescription);
		}
	}

	delete copyDescription.colors;
	delete copyDescription.colorsScheme;

	return copyDescription;
}
