import type { Property } from 'csstype';

import type {
	ColorDescription,
	ColorsDescriptionStruct,
	ColorWithStates,
} from '../../general/colors/index.ts';
import type {
	Theme,
	ThemeCssVars,
	ThemeCssVarsWide,
	ThemeDescription,
} from '../../general/index.ts';
import type { CustomMediaByViewport } from '../../general/tools/customMedia.ts';
import type { Adaptive, Breakpoints } from '../../general/tools/index.ts';
import type { DefaultViewports, ViewportsTuple } from '../../general/tools/viewports.ts';
import type { Font } from '../../general/typography/index.ts';

export interface LocalParadigmColorsDescriptionStruct {
	/**
	 * @desc Legacy. Color for Paradigm contrast buttons
	 * @tags color, component, legacy
	 */
	colorButtonContrast: ColorDescription;

	/**
	 * @desc Legacy. Translucent color for Paradigm contrast buttons
	 * @tags color, component, legacy, alpha
	 */
	colorButtonContrastAlpha: ColorDescription;

	/**
	 * @desc Legacy. Color for ratings
	 * @tags color, component, legacy
	 */
	colorRating: ColorDescription;

	/**
	 * @desc Legacy. Background of the Thumb component with an error
	 * @tags color, component, background, legacy, alpha
	 */
	colorThumbErrorBackgroundAlpha: ColorDescription;

	/**
	 * @desc Translucent tinted accent background, turns white in the dark theme
	 * @tags color, background, alpha, themed
	 */
	colorBackgroundAccentTintThemedAlpha: ColorDescription;

	/**
	 * @desc Translucent tinted accent background
	 * @tags color, background, alpha
	 */
	colorBackgroundAccentTintAlpha: ColorDescription;

	/**
	 * @desc Tinted accent background, turns white in the dark theme
	 * @tags color, background, themed
	 */
	colorBackgroundAccentTintThemed: ColorDescription;

	/**
	 * @desc Tinted background of warning elements. Turns
	 *       neutral in the dark theme. Translucent
	 * @tags color, background, alpha, themed
	 */
	colorBackgroundWarningTintThemedAlpha: ColorDescription;

	/**
	 * @desc Translucent tinted background of warning elements
	 * @tags color, background, alpha
	 */
	colorBackgroundWarningTintAlpha: ColorDescription;

	/**
	 * @desc Tinted background of warning elements. Turns neutral in the dark theme
	 * @tags color, background, themed
	 */
	colorBackgroundWarningTintThemed: ColorDescription;

	/**
	 * @desc Tinted background of warning elements
	 * @tags color, background
	 */
	colorBackgroundWarningTint: ColorDescription;

	/**
	 * @desc Tinted background for errors and negative
	 *       scenarios. Turns neutral in the dark theme. Translucent
	 * @tags color, background, alpha, themed
	 */
	colorBackgroundNegativeTintThemedAlpha: ColorDescription;

	/**
	 * @desc Translucent tinted background for errors and negative scenarios
	 * @tags color, background, alpha
	 */
	colorBackgroundNegativeTintAlpha: ColorDescription;

	/**
	 * @desc Tinted background for errors and negative
	 *       scenarios. Turns neutral in the dark theme
	 * @tags color, background, themed
	 */
	colorBackgroundNegativeTintThemed: ColorDescription;

	/**
	 * @desc Tinted background for positive scenarios.
	 *       Turns neutral in the dark theme. Translucent
	 * @tags color, background, alpha, themed
	 */
	colorBackgroundPositiveTintThemedAlpha: ColorDescription;

	/**
	 * @desc Translucent tinted background for positive scenarios
	 * @tags color, background, alpha
	 */
	colorBackgroundPositiveTintAlpha: ColorDescription;

	/**
	 * @desc Tinted background for positive scenarios.
	 *       Turns neutral in the dark theme
	 * @tags color, background, themed
	 */
	colorBackgroundPositiveTintThemed: ColorDescription;

	colorTooltipBackgroundBlueTint: ColorDescription;
	colorTooltipBackgroundGreenTint: ColorDescription;
	colorTooltipBackgroundOrangeTint: ColorDescription;
	colorTooltipBackgroundPurpleTint: ColorDescription;
	colorTooltipTextBlueThemed: ColorDescription;
	colorTooltipTextGreenThemed: ColorDescription;
	colorTooltipTextOrangeThemed: ColorDescription;
	colorTooltipTextPurpleThemed: ColorDescription;

	// Product colors
	colorBackgroundSky: ColorDescription;
	colorBackgroundSkyAlpha: ColorDescription;

	// Counter colors
	colorCounterBackgroundSecondaryAlpha: ColorDescription;
	colorCounterBackgroundTertiaryAlpha: ColorDescription;
	colorCounterTextTertiary: ColorDescription;

	/**
	 * @desc Translucent button background. Used for the Secondary Overlay Button
	 * @tags color, background, alpha
	 */
	colorButtonBackgroundAlpha: ColorDescription;

	// Portal background and invariant background colors
	/**
	 * @desc Main background for the desktop web. The mobile version uses colorBackground
	 * @tags color, background
	 */
	colorBackgroundPortal: ColorDescription;
	colorBackgroundMustardInvariably: ColorDescription;
	colorBackgroundBerryRedInvariably: ColorDescription;
	colorBackgroundIcyBlueThemed: ColorDescription;
	colorBackgroundFrostedGreenThemed: ColorDescription;
	colorBackgroundPeachBrownThemed: ColorDescription;
	colorBackgroundRoseWineThemed: ColorDescription;

	// Icon colors
	colorIconGoldInvariably: ColorDescription;
	colorIconDeepBlue: ColorDescription;
	colorIconOceanBlue: ColorDescription;
	colorIconDeepBrown: ColorDescription;
	colorIconAmberBrown: ColorDescription;
	colorIconDeepGreen: ColorDescription;
	colorIconFreshGreen: ColorDescription;
	colorIconWine: ColorDescription;

	// Text and icon colors on dark backgrounds
	/**
	 * @desc Accent text color on dark backgrounds. Same in light and dark themes
	 * @tags color, text, accent
	 */
	colorTextAccentOnDark: ColorDescription;

	/**
	 * @desc Negative text color on dark backgrounds. Same in light and dark themes
	 * @tags color, text, negative
	 */
	colorTextNegativeOnDark: ColorDescription;

	/**
	 * @desc Accent icon color on dark backgrounds. Same in light and dark themes
	 * @tags color, icon, accent
	 */
	colorIconAccentOnDark: ColorDescription;

	/**
	 * @desc Negative icon color on dark backgrounds. Same in light and dark themes
	 * @tags color, icon, negative
	 */
	colorIconNegativeOnDark: ColorDescription;

	// Avatar colors
	colorAvatarRed: ColorDescription;
	colorAvatarOrange: ColorDescription;
	colorAvatarPeach: ColorDescription;
	colorAvatarYellow: ColorDescription;
	colorAvatarLime: ColorDescription;
	colorAvatarGreen: ColorDescription;
	colorAvatarCyan: ColorDescription;
	colorAvatarMint: ColorDescription;
	colorAvatarSeagreen: ColorDescription;
	colorAvatarSky: ColorDescription;
	colorAvatarBlue: ColorDescription;
	colorAvatarIndigo: ColorDescription;
	colorAvatarViolet: ColorDescription;
	colorAvatarLavender: ColorDescription;
	colorAvatarCoral: ColorDescription;
	colorAvatarPink: ColorDescription;

	// Other
	colorAccentLimeTintAlpha: ColorDescription;

	/**
	 * @desc Translucent background of a portal tab
	 * @tags color, component, background, alpha
	 */
	colorPortalTabBackgroundAlpha: ColorDescription;

	/**
	 * @desc Text color of a portal tab
	 * @tags color, component, text
	 */
	colorPortalTabText: ColorDescription;
}

export type ParadigmLocalColors = {
	[key in keyof LocalParadigmColorsDescriptionStruct]: ColorWithStates;
};

// half of these variables seem unneeded or unused
// @todo review them
export interface ParadigmLocalSizes {
	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeArrowHeight: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeArrowWidth: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBasePadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBorderWidthTab: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBorderWidthBar: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBorderWidthAccent: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBorderWidthAccentSecondary: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeControlButtonWidthMin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizePromoButtonClose: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeButtonSliderHeight: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeButtonSliderWidth: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeButtonSliderWidthPointer: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeFieldWidthMin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeLabelWidth: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeProgress: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeProgressScroll: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeDotBullet: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeDotIndicate: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeDotClickable: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeVerticalPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeButtonMorePadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIconMorePadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeButtonIconPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeDivPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeMenuPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTagPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTabPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTableHorizontalPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTableVerticalPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeSliceTopPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeSliceBottomPadding: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBaseMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeLabelVerticalMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTipMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeFieldHorizontalMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeFieldVerticalMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeFieldSetMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIconMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeChoiceMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeMenuMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTagMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeTabMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeBulletMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeAttributeMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizePopupMargin: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeHeaderIcon: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeWysiwygIcon: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIllustrationS: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIllustrationXM: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIllustrationM: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIllustrationL: number;

	/**
	 * @desc Legacy
	 * @tags size, legacy
	 * @deprecated
	 */
	sizeIllustrationXXL: number;
}

export interface ParadigmToneValues {
	/**
	 * @desc Legacy. Opacity value
	 * @tags legacy
	 * @deprecated
	 */
	toneValueOverlay: number;

	/**
	 * @desc Legacy. Opacity value
	 * @tags legacy
	 * @deprecated
	 */
	toneValueViewer: number;

	/**
	 * @desc Legacy. Opacity value
	 * @tags legacy
	 * @deprecated
	 */
	toneValueToolbar: number;

	/**
	 * @desc Legacy. Opacity value
	 * @tags legacy
	 * @deprecated
	 */
	toneValueHover: number;

	/**
	 * @desc Legacy. Opacity value
	 * @tags legacy
	 * @deprecated
	 */
	toneValueActive: number;

	/**
	 * @desc Legacy. Opacity value
	 * @tags legacy
	 * @deprecated
	 */
	toneValueFocus: number;
}

export interface ParadigmBorders {
	/**
	 * @desc Legacy
	 * @tags legacy
	 * @deprecated
	 */
	typeBorderButton: Property.BorderStyle;

	/**
	 * @desc Legacy
	 * @tags legacy
	 * @deprecated
	 */
	typeBorderPosition: Property.BorderStyle;
}

// todo remove and replace with contextual tokens in projects
export interface ParadigmLocalFonts {
	// large fonts
	/**
	 * @desc Legacy. Large title from the Paradigm theme
	 * @tags font, legacy
	 * @deprecated
	 */
	fontH0: Font;

	/**
	 * @desc Legacy. Large title from the Paradigm theme
	 * @tags font, legacy
	 * @deprecated
	 */
	fontH1: Font;

	/**
	 * @desc Legacy. Large title from the Paradigm theme
	 * @tags font, legacy
	 * @deprecated
	 */
	fontH2: Font;
}

export interface ParadigmHelpers {
	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	sizeBase: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	sizeGrid: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x0: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x025: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x05: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x1: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x2: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x3: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x4: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x5: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x6: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x8: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x10: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x12: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x15: number;

	/**
	 * @desc Legacy
	 * @tags legacy, size
	 * @deprecated
	 */
	x20: number;
}

interface AdaptiveValues extends ParadigmLocalFonts, ParadigmLocalSizes {}
type ParadigmAdaptiveTokens = {
	[key in keyof AdaptiveValues]: Adaptive<AdaptiveValues[key]>;
};

export interface ParadigmThemeDescription<Vt extends ViewportsTuple = DefaultViewports>
	extends ThemeDescription,
		ParadigmAdaptiveTokens,
		ParadigmToneValues,
		ParadigmBorders,
		ParadigmHelpers,
		Breakpoints<Vt> {
	colors: LocalParadigmColorsDescriptionStruct & ColorsDescriptionStruct;
}

interface ParadigmThemeStatic<Vt extends ViewportsTuple = DefaultViewports>
	extends Theme,
		Breakpoints<Vt>,
		ParadigmAdaptiveTokens,
		ParadigmToneValues,
		ParadigmBorders,
		ParadigmHelpers,
		ParadigmLocalColors {}

export type ParadigmTheme<Vt extends ViewportsTuple = DefaultViewports> = ParadigmThemeStatic<Vt> &
	CustomMediaByViewport<Vt>;

export type ParadigmThemeCssVarsWide<Vt extends ViewportsTuple = DefaultViewports> =
	ThemeCssVarsWide<ParadigmTheme<Vt>, 'breakpoints'>;

export type ParadigmThemeCssVars<
	Vt extends ViewportsTuple = DefaultViewports,
	T extends Breakpoints<Vt> = ParadigmTheme<Vt>,
> = ThemeCssVars<T, 'breakpoints'>;
