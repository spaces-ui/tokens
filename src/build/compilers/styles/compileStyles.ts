import 'css.escape';

import { deepStrictEqual } from 'node:assert';

import { stripIndent } from 'common-tags';

import { getAllButColors } from '../../../build/helpers/getAllButColors.ts';
import { getAllButSizes } from '../../../build/helpers/getAllButSizes.ts';
import { getOnlyColors } from '../../../build/helpers/getOnlyColors.ts';
import { unCamelcasify } from '../../../build/helpers/unCamelcasify.ts';
import type { PixelifyTheme } from '../../../interfaces/general/index.ts';
import type { Formats } from './helpers/tokenProcessors.ts';
import {
	customMediaDeclaration,
	EStyleTypes,
	processGroupToken,
	varDeclarations,
	variablesStatementDeclaration,
} from './helpers/tokenProcessors.ts';
import {
	isAdaptiveFlatToken,
	isColor,
	isCustomMediaToken,
	isGroupToken,
	isString,
} from './helpers/tokenRecognition.ts';

export const serviceKeys = ['breakpoints', 'prefix', 'themeType'] as const;

export type CompileStylesMode =
	| 'default'
	| 'onlyVariables'
	| 'onlyVariablesLocal'
	| 'onlyVariablesLocalIncremental'
	| 'onlyColors'
	| 'withAdaptiveGroups'
	| 'onlyAdaptiveGroups'
	| 'noSizes'
	| 'noColors';

function isClassicCssType(format: Formats): boolean {
	return format === EStyleTypes.CSS || format === EStyleTypes.PCSS;
}

export function getPrefix<PT extends PixelifyTheme>(format: Formats, theme: PT): string {
	let prefix = theme.prefix ? `${theme.prefix}-` : '';

	if (isClassicCssType(format) && prefix) {
		prefix += '-';
	}

	if (format === EStyleTypes.CSS && !prefix) {
		prefix = 'spaces--';
	}

	return prefix;
}

function isOnlyVariables(mode: CompileStylesMode): boolean {
	return mode.toLowerCase().includes('onlyvariables');
}

function isLocal(mode: CompileStylesMode): boolean {
	return mode.toLowerCase().includes('local');
}

function isIncremental(mode: CompileStylesMode): boolean {
	return mode.toLowerCase().includes('incremental');
}

function getThemeNameBase(theme: PixelifyTheme): string {
	return theme.themeNameBase ?? theme.themeName;
}

export function getRootSelector<PT extends PixelifyTheme>(
	theme: PT,
	mode: CompileStylesMode,
): string {
	if (!isLocal(mode)) {
		return ':root';
	}

	return `.${getPrefix(EStyleTypes.CSS, theme)}${getThemeNameBase(theme)}--${theme.colorsScheme}`;
}

function isDeepEqual(actual: unknown, expected: unknown): boolean {
	try {
		deepStrictEqual(actual, expected);
		return true;
	} catch (_) {
		return false;
	}
}

/**
 * Compiles a style string (in different formats) from a theme
 */
export const compileStyles = <PT extends PixelifyTheme = PixelifyTheme>(
	format: Formats,
	theme: PT,
	mode: CompileStylesMode = 'default',
	themeBase?: PT,
): string => {
	const classicCssType = isClassicCssType(format);
	const prefix = getPrefix(format, theme);
	const rootSelector = getRootSelector(theme, mode);
	const incremental = isIncremental(mode);

	const getDeclaration = varDeclarations[format];
	const getVariableStatement = variablesStatementDeclaration[format];
	const getCustomMediaDeclaration = customMediaDeclaration[format];

	let result = '';
	let variables = '';
	let groupTokens = '';
	let processedTheme = theme;

	switch (mode) {
		case 'onlyColors':
			processedTheme = getOnlyColors(processedTheme);
			break;

		case 'noSizes':
			processedTheme = getAllButSizes(processedTheme, (processedTheme as any).themeNameBase);
			break;

		case 'noColors':
			processedTheme = getAllButColors(processedTheme, (processedTheme as any).themeNameBase);
			break;
	}

	Object.keys(processedTheme).forEach((key) => {
		// skip service keys
		if (serviceKeys.includes(key as 'breakpoints' | 'prefix' | 'themeType')) {
			return;
		}

		const token = processedTheme[key];

		// in incremental mode skip tokens whose values match themeBase
		if (incremental && themeBase && isDeepEqual(token, themeBase[key])) {
			return;
		}

		// if the variable is a string (for example, a theme name)
		if (isString(token, key)) {
			variables += getVariableStatement(getDeclaration(key, prefix), `'${CSS.escape(token)}'`);
			return;
		}

		// if the variable is a color
		if (isColor(token)) {
			Object.keys(token).forEach((colorState) => {
				const value = token[colorState];

				variables += getVariableStatement(
					getDeclaration(key, prefix),
					value,
					colorState !== 'normal' ? `--${colorState}` : '',
				);
			});
			return;
		}

		// if the variable is an object (a group of values)
		// for example, fonts
		if (isGroupToken(token)) {
			const groupTokenResult = processGroupToken({
				format,
				prefix,
				token,
				key,
				adaptiveMode: mode as any,
			});

			variables += groupTokenResult.variables;
			groupTokens += groupTokenResult.groupTokens;
			return;
		}

		if (isAdaptiveFlatToken(token)) {
			Object.keys(token).forEach((adaptivivityState) => {
				const value = token[adaptivivityState];

				variables += getVariableStatement(
					getDeclaration(key, prefix),
					value,
					`--${unCamelcasify(adaptivivityState, classicCssType ? '_' : '-')}`,
				);
			});
			return;
		}

		if (isCustomMediaToken(key)) {
			if (getCustomMediaDeclaration) {
				groupTokens += getCustomMediaDeclaration(key, token);
			}
			return;
		}

		// a regular variable
		variables += getVariableStatement(getDeclaration(key, prefix), token);
	});

	result = variables;

	if (classicCssType && variables) {
		result = stripIndent`
		${rootSelector} {
		${variables.split('\n').join('\n\t\t')}}
		`;
	}

	if (isOnlyVariables(mode)) {
		return stripIndent(result);
	}

	if (mode === 'onlyAdaptiveGroups') {
		return stripIndent(groupTokens);
	}

	result += `\n\n${groupTokens}`;

	return stripIndent(result);
};
