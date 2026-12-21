import type { Property } from 'csstype';

import type { StaticTokens, Tokens } from '../general/tools/tokenValue.ts';
import type { Animations } from './animations/index.ts';
import type { ColorDescription, Colors, ColorsDescriptionStruct } from './colors/index.ts';
import type { Effects } from './effects/index.ts';
import type { Elevation } from './elevation/index.ts';
import type { Sizes, SpacingSizes } from './geometry/index.ts';
import type { Gradients } from './gradients/index.ts';
import type { ToneValues } from './toneValues/index.ts';
import type { NamifyObject } from './tools/cssVars.ts';
import type { Adaptive } from './tools/index.ts';
import type { StringifyObject } from './tools/utils.ts';
import type { Fonts, TypographyBaseProps } from './typography/index.ts';
import type { ZIndex } from './zIndex/index.ts';

interface AdaptiveInterfaceValues extends Sizes, Fonts {}

type AdaptiveTokens = {
	[key in keyof AdaptiveInterfaceValues]: Adaptive<AdaptiveInterfaceValues[key]>;
};

export interface ColorsScheme {
	/**
	 * @desc Theme color scheme
	 * @tags service
	 * @deprecated
	 */
	colorsScheme: 'light' | 'dark';
}

export interface ColorsDescription<
	T extends { [key in keyof T]: ColorDescription } = ColorsDescriptionStruct,
> extends ColorsScheme {
	colors: T;
}

export interface ColorsFinal extends Colors, ColorsScheme {}

export interface SpecialTokens {
	/**
	 * @desc Theme name
	 * @tags service
	 */
	themeName: string;

	/**
	 * @desc Name of the theme the current one inherits from
	 * @tags service
	 */
	themeNameBase?: string;

	/**
	 * @desc Name of the theme whose values are inherited in an incremental build
	 * @tags service
	 */
	themeInheritsFrom?: string;

	/**
	 * @desc Token prefix
	 * @tags service
	 */
	prefix?: string;
}

export interface WithThemeType {
	themeType: 'root' | 'flat' | 'pixelify' | 'cssVars' | 'cssVarsWide';
}

/**
 * Interface shared by a theme description and the theme itself
 */
export interface ThemeGeneral
	extends AdaptiveTokens,
		SpecialTokens,
		ToneValues,
		ZIndex,
		TypographyBaseProps,
		Elevation,
		Gradients,
		Animations,
		Effects,
		SpacingSizes {}

/**
 * Theme description interface (all design system themes are described with this type)
 */
export interface ThemeDescription extends Tokens<ThemeGeneral>, ColorsDescription {}

/**
 * Main theme interface
 */
export interface Theme extends ThemeGeneral, ColorsFinal {
	/**
	 * @desc Theme type. Used only at compile time
	 * @tags service
	 */
	themeType: 'root';
}

/**
 * A theme with all values converted to pixels, i.e. 16 -> '16px'
 */
export type PixelifyTheme<T extends Partial<Record<keyof T, any>> = StaticTokens<Theme>> =
	StringifyObject<Omit<T, 'breakpoints' | 'themeType'>> &
		Pick<T, Extract<'breakpoints', keyof T>> & {
			themeType: 'pixelify';
			themeName: string;
			colorScheme: Property.ColorScheme;
		};

/**
 * A theme that gives each variable a name and a value: the name
 * of the corresponding css variable and a reference to it
 */
export type ThemeCssVars<T = Theme, Ex extends keyof T = never> = {
	[K in keyof Omit<T, Ex | 'themeType'>]: NamifyObject<StringifyObject<T>[K], true>;
} & Pick<T, Ex> & { themeType: 'cssVars' };

/**
 * Same as ThemeCssVars, but variables also have originValue
 * used to generate CSS variable sources
 */
export type ThemeCssVarsWide<T = Theme, Ex extends keyof T = never> = {
	[K in keyof Omit<T, Ex | 'themeType'>]: NamifyObject<StringifyObject<T>[K]>;
} & Pick<T, Ex> & { themeType: 'cssVarsWide' };
