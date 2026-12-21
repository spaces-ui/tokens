import { convertCamelToSnake } from '../../../build/helpers/convertCamelToSnake.ts';
import { staticRef } from '../../../build/helpers/tokenHelpers.ts';
import type { Theme, ThemeCssVarsWide } from '../../../interfaces/general/index.ts';
import type { CustomMediaByViewport } from '../../../interfaces/general/tools/customMedia.ts';
import type { Adaptive } from '../../../interfaces/general/tools/index.ts';
import { processCustomMedia } from '../customMedia/customMedia.ts';
import { pixelifyValues } from '../pixelifyValues/pixelifyValues.ts';

export function getVariableName({
	key,
	prefix = 'spaces',
	mode,
}: {
	key: string;
	prefix?: string;
	mode?: any | 'auto';
}): string {
	// do not append --normal for colors
	if (key === 'normal') {
		return `--${convertCamelToSnake(prefix)}`;
	}

	return `--${convertCamelToSnake(prefix)}--${convertCamelToSnake(key)}${
		mode !== undefined && mode !== 'auto' ? `--${convertCamelToSnake(mode)}` : ''
	}`;
}

function defaultValueConstruct(name: string, value?: string): string {
	return value ? `var(${name}, ${value})` : `var(${name})`;
}

interface Options {
	valueConstruct?: (name: string, value?: string) => string;
}

function processVarNaming({
	object,
	mode,
	prefix = 'spaces',
	customMedia,
	valueConstruct = defaultValueConstruct,
}: {
	object: Record<string, any>;
	prefix?: string;
	mode?: keyof Adaptive<any> | 'auto';
	customMedia: CustomMediaByViewport<any>;
} & Options): Record<string, any> {
	const result: any = {};

	// todo split into several functions instead of skipping
	Object.keys(object).forEach((key) => {
		let value = JSON.parse(JSON.stringify(object[key]));

		// do not process some theme properties
		if (key === 'breakpoints') {
			result[key] = value;
			return;
		}

		if (key === 'themeType') {
			result[key] = 'cssVarsWide';
			return;
		}

		if (typeof value === 'undefined') {
			return;
		}

		// if this is an adaptive variable
		if (typeof value === 'object' && 'regular' in value) {
			const states = Object.keys(value);
			// if this is an adaptive object (for example, fonts)
			if (typeof value.regular === 'object') {
				result[key] = (['auto', ...states] as const).reduce<
					Partial<{ [key in keyof Adaptive<any> | 'auto']: any }>
				>((acc, mode: keyof Adaptive<any> | 'auto') => {
					acc[mode] = processVarNaming({
						object: value[mode] ?? value.regular,
						prefix: `${prefix}--${key}`,
						mode,
						customMedia,
						valueConstruct,
					});
					return acc;
				}, {});

				return;
			}

			// a regular adaptive variable, an object has to be built
			result[key] = (['auto', ...states] as const).reduce<
				Partial<{ [key in keyof Adaptive<any> | 'auto']: any }>
			>((acc, mode) => {
				if (mode === 'auto') {
					const name = getVariableName({ key, prefix, mode: 'auto' });

					acc[mode] = {
						name,
						value: valueConstruct(name),
					};
				} else {
					const name = getVariableName({ key, prefix, mode });
					const originalValue = value[mode];
					acc[mode] = {
						name,
						value: valueConstruct(name, originalValue),
						originalValue,
					};
				}

				return acc;
			}, {});
			return;
		}

		if (typeof value === 'object') {
			result[key] = processVarNaming({
				object: value,
				prefix: `${prefix}--${key}`,
				mode,
				customMedia,
				valueConstruct,
			});
			return;
		}

		if (Object.keys(customMedia).includes(key)) {
			value = JSON.stringify(value);
		}

		const name = getVariableName({ key, prefix, mode });
		result[key] =
			mode !== 'auto'
				? ({
						name,
						value: valueConstruct(name, value),
						originalValue: value,
					} as any)
				: ({
						name,
						value: valueConstruct(name),
					} as any);
	});

	return result;
}

/**
 * Processor that builds a complex structure for a CssVars theme from a theme
 */
export function extractVarsNames<T = Theme>(
	sourceTheme: T,
	opt: Options = {},
): ThemeCssVarsWide<T> {
	const typedSourceTheme: Partial<Theme> = sourceTheme as any;

	const pixelifyedTheme = pixelifyValues(sourceTheme);

	const customMedia = processCustomMedia(sourceTheme);

	return processVarNaming({
		object: pixelifyedTheme,
		prefix: staticRef(typedSourceTheme.prefix),
		customMedia,
		...opt,
	}) as any;
}
