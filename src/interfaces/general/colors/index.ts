import type { Property } from 'csstype';

import type { ColorsDescription, ColorsScheme } from '../index.ts';

/**
 * Interface of all output colors
 */
export interface ColorWithStates {
	normal: Property.Color;
	hover: Property.Color;
	active: Property.Color;
}

export type ColorDescriptionStatic = Property.Color | ColorWithStates;

// biome-ignore format: Preserve the existing multiline recursive type definition.
export type ColorDescriptionCallable<
	T extends { [key in keyof T]: ColorDescription } = ColorsDescriptionStruct,
> = (
	theme: Partial<ColorsScheme & ColorsDescription<T>>,
) => ColorDescription;

export type ColorDescription<
	T extends { [key in keyof T]: ColorDescription } = ColorsDescriptionStruct,
> = ColorDescriptionStatic | ColorDescriptionCallable<T>;

/**
 * In a color description a plain string is enough
 * (states are then generated at build time)
 * Or color states can be set manually
 */
export interface ColorsDescriptionStruct {
	// Background
	/**
	 * @desc Accent background for interface elements
	 * @tags color, background
	 */
	colorBackgroundAccent: ColorDescription;

	/**
	 * @desc Accent background that turns white in the dark theme
	 * @tags color, background, themed
	 */
	colorBackgroundAccentThemed: ColorDescription;

	/**
	 * @desc Translucent accent background that turns white in the dark theme
	 * @tags color, background, themed
	 */
	colorBackgroundAccentThemedAlpha: ColorDescription;

	/**
	 * @desc Tinted accent background
	 * @tags color, background
	 */
	colorBackgroundAccentTint: ColorDescription;

	/**
	 * @desc Alternative accent background for interface elements
	 * @tags color, background
	 */
	colorBackgroundAccentAlternative: ColorDescription;

	/**
	 * @desc Main page background
	 * @tags color, background
	 */
	colorBackground: ColorDescription;

	/**
	 * @desc Background under page content
	 * @tags color, background
	 */
	colorBackgroundContent: ColorDescription;

	/**
	 * @desc Translucent background
	 * @tags color, background
	 */
	colorBackgroundContentAlpha: ColorDescription;

	/**
	 * @desc Background opposite to the content background.
	 * @tags color, background
	 */
	colorBackgroundContentInverse: ColorDescription;

	/**
	 * @desc Secondary background
	 * @tags color, background
	 */
	colorBackgroundSecondary: ColorDescription;

	/**
	 * @desc Translucent secondary background
	 * @tags color, background, alpha
	 */
	colorBackgroundSecondaryAlpha: ColorDescription;

	/**
	 * @desc Tertiary background
	 * @tags color, background
	 */
	colorBackgroundTertiary: ColorDescription;

	/**
	 * @desc Translucent tertiary background
	 * @tags color, background, alpha
	 */
	colorBackgroundTertiaryAlpha: ColorDescription;

	/**
	 * @desc White contrast background, theme-independent
	 * @tags color, background
	 */
	colorBackgroundContrast: ColorDescription;

	/**
	 * @desc Translucent secondary contrast background
	 * @tags color, background, alpha
	 */
	colorBackgroundContrastSecondaryAlpha: ColorDescription;

	/**
	 * @desc Contrast background opposite to white, theme-independent
	 * @tags color, background
	 */
	colorBackgroundContrastInverse: ColorDescription;

	/**
	 * @desc Contrast background, turns gray in the dark theme
	 * @tags color, background
	 */
	colorBackgroundContrastThemed: ColorDescription;

	/**
	 * @desc Popup background
	 * @tags color, background
	 */
	colorBackgroundModal: ColorDescription;

	/**
	 * @desc Color opposite to the popup background.
	 * @tags color, background
	 */
	colorBackgroundModalInverse: ColorDescription;

	/**
	 * @desc Background for positive scenarios
	 * @tags color, background
	 */
	colorBackgroundPositive: ColorDescription;

	/**
	 * @desc Tinted background for positive scenarios
	 * @tags color, background
	 */
	colorBackgroundPositiveTint: ColorDescription;

	/**
	 * @desc Background of warning elements
	 * @tags color, background
	 */
	colorBackgroundWarning: ColorDescription;

	/**
	 * @desc Background for errors and negative scenarios
	 * @tags color, background
	 */
	colorBackgroundNegative: ColorDescription;

	/**
	 * @desc Tinted background for errors and negative scenarios
	 * @tags color, background
	 */
	colorBackgroundNegativeTint: ColorDescription;

	/**
	 * @desc Tinted background for important information in neutral scenarios
	 * @tags color, background
	 */
	colorBackgroundInfoTint: ColorDescription;

	/**
	 * @desc Background for inputs, selects and similar components
	 * @tags color, component, background
	 */
	colorFieldBackground: ColorDescription;

	/**
	 * @desc Background color. Used in the Header component
	 * @tags color, component, background
	 */
	colorHeaderBackground: ColorDescription;

	// Text
	/**
	 * @desc Accent text color
	 * @tags color, text
	 */
	colorTextAccent: ColorDescription;

	/**
	 * @desc Accent text color, turns white in the dark theme
	 * @tags color, text, themed
	 */
	colorTextAccentThemed: ColorDescription;

	/**
	 * @desc Primary text color
	 * @tags color, text
	 */
	colorTextPrimary: ColorDescription;

	/**
	 * @desc Translucent primary text color
	 * @tags color, text, alpha
	 */
	colorTextPrimaryAlpha: ColorDescription;

	/**
	 * @desc Primary text color that does not change with the theme
	 * @tags color, text
	 */
	colorTextPrimaryInvariably: ColorDescription;

	/**
	 * @desc Secondary text color
	 * @tags color, text
	 */
	colorTextSecondary: ColorDescription;

	/**
	 * @desc Translucent secondary text color
	 * @tags color, text, alpha
	 */
	colorTextSecondaryAlpha: ColorDescription;

	/**
	 * @desc Subhead text color
	 * @tags color, text
	 */
	colorTextSubhead: ColorDescription;

	/**
	 * @desc Tertiary text color
	 * @tags color, text
	 */
	colorTextTertiary: ColorDescription;

	/**
	 * @desc Contrast text color that does not change with the theme
	 * @tags color, text
	 */
	colorTextContrast: ColorDescription;

	/**
	 * @desc Contrast text color
	 * @tags color, text, themed
	 */
	colorTextContrastThemed: ColorDescription;

	/**
	 * @desc Text color for positive scenarios
	 * @tags color, text
	 */
	colorTextPositive: ColorDescription;

	/**
	 * @desc Text color for errors or highlighting negative scenarios
	 * @tags color, text
	 */
	colorTextNegative: ColorDescription;

	/**
	 * @desc Link text color
	 * @tags color, text
	 */
	colorTextLink: ColorDescription;

	/**
	 * @desc Link text color, turns white in the dark theme
	 * @tags color, text, themed
	 */
	colorTextLinkThemed: ColorDescription;

	/**
	 * @desc Tertiary link text color
	 * @tags color, text
	 */
	colorTextLinkTint: ColorDescription;

	/**
	 * @desc Visited link text color
	 * @tags color, text
	 */
	colorTextLinkVisited: ColorDescription;

	/**
	 * @desc Muted text color
	 * @tags color, text
	 */
	colorTextMuted: ColorDescription;

	/**
	 * @desc Contrast link color. White in all themes
	 * @tags color
	 */
	colorLinkContrast: ColorDescription;

	// Icons
	/**
	 * @desc Accent icon color
	 * @tags color, icon
	 */
	colorIconAccent: ColorDescription;

	/**
	 * @desc Accent icon color, turns contrast in the dark theme
	 * @tags color, icon, themed
	 */
	colorIconAccentThemed: ColorDescription;

	/**
	 * @desc Primary icon color
	 * @tags color, icon
	 */
	colorIconPrimary: ColorDescription;

	/**
	 * @desc Primary icon color that does not change with the theme
	 * @tags color, icon
	 */
	colorIconPrimaryInvariably: ColorDescription;

	/**
	 * @desc Medium-saturation icon color
	 * @tags color, icon
	 */
	colorIconMedium: ColorDescription;

	/**
	 * @desc Translucent medium-saturation icon color
	 * @tags color, icon, alpha
	 */
	colorIconMediumAlpha: ColorDescription;

	/**
	 * @desc Secondary icon color
	 * @tags color, icon
	 */
	colorIconSecondary: ColorDescription;

	/**
	 * @desc Translucent secondary icon color
	 * @tags color, icon, alpha
	 */
	colorIconSecondaryAlpha: ColorDescription;

	/**
	 * @desc Tertiary icon color
	 * @tags color, icon
	 */
	colorIconTertiary: ColorDescription;

	/**
	 * @desc Translucent tertiary icon color
	 * @tags color, icon, alpha
	 */
	colorIconTertiaryAlpha: ColorDescription;

	/**
	 * @desc White icon color
	 * @tags color, icon
	 */
	colorIconContrast: ColorDescription;

	/**
	 * @desc White icon color that changes in the dark theme
	 * @tags color, icon, themed
	 */
	colorIconContrastThemed: ColorDescription;

	/**
	 * @desc Secondary white icon color
	 * @tags color, icon
	 */
	colorIconContrastSecondary: ColorDescription;

	/**
	 * @desc Icon color for positive scenarios
	 * @tags color, icon
	 */
	colorIconPositive: ColorDescription;

	/**
	 * @desc Icon color for warnings
	 * @tags color, icon
	 */
	colorIconWarning: ColorDescription;

	/**
	 * @desc Icon color for errors and other negative scenarios
	 * @tags color, icon
	 */
	colorIconNegative: ColorDescription;

	// Stroke
	/**
	 * @desc Accent stroke color
	 * @tags color,stroke
	 */
	colorStrokeAccent: ColorDescription;

	/**
	 * @desc Accent stroke color, turns white in the dark theme
	 * @tags color, stroke, themed
	 */
	colorStrokeAccentThemed: ColorDescription;

	/**
	 * @desc Stroke color for positive scenarios
	 * @tags color, stroke
	 */
	colorStrokePositive: ColorDescription;

	/**
	 * @desc Stroke color for errors or highlighting negative scenarios
	 * @tags color, stroke
	 */
	colorStrokeNegative: ColorDescription;

	/**
	 * @desc Contrast stroke color. Does not change with the theme
	 * @tags color, stroke
	 */
	colorStrokeContrast: ColorDescription;

	/**
	 * @desc Neutral stroke color.
	 * @tags color, stroke
	 */
	colorStrokePrimary: ColorDescription;

	/**
	 * @desc Translucent stroke color for images
	 * @tags color, component, alpha
	 */
	colorImageBorderAlpha: ColorDescription;

	/**
	 * @desc Stroke of inputs, selects and other components. Translucent
	 * @tags color, component, alpha
	 */
	colorFieldBorderAlpha: ColorDescription;

	/**
	 * @desc Translucent primary separator color
	 * @tags color, stroke, alpha
	 */
	colorSeparatorPrimaryAlpha: ColorDescription;

	/**
	 * @desc Secondary separator color
	 * @tags color, stroke
	 */
	colorSeparatorSecondary: ColorDescription;

	/**
	 * @desc Primary separator color
	 * @tags color, stroke
	 */
	colorSeparatorPrimary: ColorDescription;

	/**
	 * @desc Primary separator color for 2x screens
	 * @tags color, stroke
	 */
	colorSeparatorPrimary2x: ColorDescription;

	/**
	 * @desc Primary separator color for 3x screens
	 * @tags color, stroke
	 */
	colorSeparatorPrimary3x: ColorDescription;

	// Palette
	/**
	 * @desc Color palette. Blue
	 * @tags color, palette
	 */
	colorAccentBlue: ColorDescription;

	/**
	 * @desc Color palette. Gray
	 * @tags color, palette
	 */
	colorAccentGray: ColorDescription;

	/**
	 * @desc Color palette. Red
	 * @tags color, palette
	 */
	colorAccentRed: ColorDescription;

	/**
	 * @desc Color palette. Fiery orange
	 * @tags color, palette
	 */
	colorAccentOrangeFire: ColorDescription;

	/**
	 * @desc Color palette. Orange
	 * @tags color, palette
	 */
	colorAccentOrange: ColorDescription;

	/**
	 * @desc Color palette. Soft orange
	 * @tags color, palette
	 */
	colorAccentOrangePeach: ColorDescription;

	/**
	 * @desc Color palette. Lime
	 * @tags color, palette
	 */
	colorAccentLime: ColorDescription;

	/**
	 * @desc Color palette. Green
	 * @tags color, palette
	 */
	colorAccentGreen: ColorDescription;

	/**
	 * @desc Color palette. Cyan
	 * @tags color, palette
	 */
	colorAccentCyan: ColorDescription;

	/**
	 * @desc Color palette. Azure
	 * @tags color, palette
	 */
	colorAccentAzure: ColorDescription;

	/**
	 * @desc Color palette. Violet
	 * @tags color, palette
	 */
	colorAccentPurple: ColorDescription;

	/**
	 * @desc Color palette. Lilac
	 * @tags color, palette
	 */
	colorAccentViolet: ColorDescription;

	/**
	 * @desc Color palette. Raspberry pink
	 * @tags color, palette
	 */
	colorAccentRaspberryPink: ColorDescription;

	/**
	 * @desc Color palette. Pink
	 * @tags color, palette
	 */
	colorAccentPink: ColorDescription;

	/**
	 * @desc Secondary accent color for individual projects
	 * @tags color, palette
	 */
	colorAccentSecondary: ColorDescription;

	// Other
	/**
	 * @desc Primary color for overlay backdrops
	 * @tags color, overlay
	 */
	colorOverlayPrimary: ColorDescription;

	/**
	 * @desc Secondary color for overlay backdrops
	 * @tags color, overlay
	 */
	colorOverlaySecondary: ColorDescription;

	/**
	 * @desc Background for the Avatar component. Opaque
	 * @tags color, component
	 */
	colorAvatarOverlay: ColorDescription;

	/**
	 * @desc Background for the Avatar component, opposite to the colorAvatarOverlay token. Translucent
	 * @tags color, component, alpha
	 */
	colorAvatarOverlayInverseAlpha: ColorDescription;

	/**
	 * @desc Placeholder image color
	 * @tags color, component
	 */
	colorImagePlaceholder: ColorDescription;

	/**
	 * @desc Translucent placeholder image color
	 * @tags color, component, alpha
	 */
	colorImagePlaceholderAlpha: ColorDescription;

	/**
	 * @desc Color for the Skeleton component. Gradient start
	 * @tags color, component
	 */
	colorSkeletonFrom: ColorDescription;

	/**
	 * @desc Color for the Skeleton component. Gradient end
	 * @tags color, component
	 */
	colorSkeletonTo: ColorDescription;

	/**
	 * @desc Icon color in the WriteBar component
	 * @tags color, component, icon
	 */
	colorWriteBarIcon: ColorDescription;

	/**
	 * @desc Input background in the WriteBar component
	 * @tags color, component, background
	 */
	colorWriteBarInputBackground: ColorDescription;

	/**
	 * @desc Input background in the WriteBar component
	 * @tags color, component
	 */
	colorWriteBarInputBorder: ColorDescription;

	/**
	 * @desc Translucent input background in the WriteBar component
	 * @tags color, component, alpha
	 */
	colorWriteBarInputBorderAlpha: ColorDescription;

	/**
	 * @desc Color token for the ActionSheet component. Text color
	 * @tags color, component, text
	 */
	colorActionSheetText: ColorDescription;

	/**
	 * @desc Background for the Progress component
	 * @tags color, component, background
	 */
	colorTrackBackground: ColorDescription;

	/**
	 * @desc Fill background for the Progress component
	 * @tags color, component
	 */
	colorTrackBuffer: ColorDescription;

	/**
	 * @desc Search background. The Search component
	 * @tags color, component, background
	 */
	colorSearchFieldBackground: ColorDescription;

	/**
	 * @desc Icon color in the PanelHeader component
	 * @tags color, component, icon
	 */
	colorPanelHeaderIcon: ColorDescription;

	/**
	 * @desc Transparent color. Used for state effects of transparent components
	 * @tags color, alpha, service
	 */
	colorTransparent: ColorDescription;

	/**
	 * @desc Background of SegmentedControl items
	 * @tags color, component, background
	 */
	colorSegmentedControl: ColorDescription;

	/**
	 * @desc Text color of an inactive tab in the tab bar
	 * @tags color, component, background
	 */
	colorTabbarTextInactive: ColorDescription;

	/**
	 * @desc Button text color
	 * @tags color
	 */
	colorButtonText: ColorDescription;

	/**
	 * @desc Button icon color
	 * @tags color, icon
	 */
	colorButtonIcon: ColorDescription;

	/**
	 * @desc Button stroke color
	 * @tags color, stroke
	 */
	colorButtonStroke: ColorDescription;

	// Themed colors, turn white in the dark theme
}

export type Colors = {
	[key in keyof ColorsDescriptionStruct]: ColorWithStates;
};
