import type { Property } from 'csstype';

type TLength = string | 0;

export type Font = {
	fontSize: number;
	lineHeight: Property.LineHeight<TLength>;
	fontWeight: Property.FontWeight;
	fontFamily?: Property.FontFamily;
	letterSpacing?: Property.LetterSpacing<TLength>;
	textTransform?: Property.TextTransform;
	fontStyle?: Property.FontStyle;
	margin?: string;
	marginBottom?: string | number;
	fontVariationSettings?: FontVariationSettings;
};

/**
 * Variable font axes
 */
export type FontVariationSettings = {
	opticalSize?: string | number;
	slant?: number;
	width?: number;
};

/**
 * Variables for groups of font variables
 */
export interface Fonts {
	/**
	 * @desc Large display text, level 1
	 * @tags font
	 */
	fontDisplayTitle1: Font;

	/**
	 * @desc Large display text, level 2
	 * @tags font
	 */
	fontDisplayTitle2: Font;

	/**
	 * @desc Large display text, level 3
	 * @tags font
	 */
	fontDisplayTitle3: Font;

	/**
	 * @desc Large display text, level 4
	 * @tags font
	 */
	fontDisplayTitle4: Font;

	/**
	 * @desc Main title, level 1
	 * @tags font
	 */
	fontTitle1: Font;

	/**
	 * @desc Main title, level 2
	 * @tags font
	 */
	fontTitle2: Font;

	/**
	 * @desc Main title, level 3
	 * @tags font
	 */
	fontTitle3: Font;

	/**
	 * @desc Legacy. Not used in components now
	 * @tags font, legacy
	 * @deprecated
	 * @see fontHeadline1
	 */
	fontHeadline: Font;

	/**
	 * @desc Accent text. Used in large buttons
	 * @tags font
	 */
	fontHeadline1: Font;

	/**
	 * @desc Accent text. Used in medium buttons
	 * @tags font
	 */
	fontHeadline2: Font;

	/**
	 * @desc Body text. Its value depends on the platform
	 * @tags font
	 */
	fontText: Font;

	/**
	 * @desc Body text. Does not depend on the platform
	 * @tags font
	 */
	fontParagraph: Font;

	/**
	 * @desc Subhead text. Accent. Also used in small buttons
	 * @tags font
	 */
	fontSubhead: Font;

	/**
	 * @desc Caption text
	 * @tags font
	 */
	fontFootnote: Font;

	/**
	 * @desc Uppercase caption text
	 * @tags font
	 */
	fontFootnoteCaps: Font;

	/**
	 * @desc Footnote text, level 1
	 * @tags font
	 */
	fontCaption1: Font;

	/**
	 * @desc Uppercase footnote text, level 1
	 * @tags font
	 */
	fontCaption1Caps: Font;

	/**
	 * @desc Footnote text, level 2
	 * @tags font
	 */
	fontCaption2: Font;

	/**
	 * @desc Uppercase footnote text, level 2
	 * @tags font
	 */
	fontCaption2Caps: Font;

	/**
	 * @desc Footnote text, level 3
	 * @tags font
	 */
	fontCaption3: Font;

	/**
	 * @desc Uppercase footnote text, level 3
	 * @tags font
	 */
	fontCaption3Caps: Font;
}

/**
 * Global typography variables that can be used outside groups
 */
export interface TypographyBaseProps {
	/**
	 * @desc Fallbacks used while the font loads or if it fails to load
	 * @tags font
	 */
	fontFamilyFallbacks: Property.FontFamily;

	/**
	 * @desc Font family for headings
	 * @tags font
	 */
	fontFamilyAccent: Property.FontFamily;

	/**
	 * @desc Font family for body text
	 * @tags font
	 */
	fontFamilyBase: Property.FontFamily;

	/**
	 * @desc Font family for monospaced text
	 * @tags font
	 */
	fontFamilyMono: Property.FontFamily;

	/**
	 * @desc Font weight of the accent family. The heaviest
	 * @tags font
	 */
	fontWeightAccent1: Property.FontWeight;

	/**
	 * @desc Font weight of the accent family. Medium
	 * @tags font
	 */
	fontWeightAccent2: Property.FontWeight;

	/**
	 * @desc Font weight of the accent family. The lightest
	 * @tags font
	 */
	fontWeightAccent3: Property.FontWeight;

	/**
	 * @desc Font weight of the base family. The heaviest
	 * @tags font
	 */
	fontWeightBase1: Property.FontWeight;

	/**
	 * @desc Font weight of the base family. Medium
	 * @tags font
	 */
	fontWeightBase2: Property.FontWeight;

	/**
	 * @desc Font weight of the base family. The lightest
	 * @tags font
	 */
	fontWeightBase3: Property.FontWeight;
}
