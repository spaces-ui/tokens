import type { ThemeSpacesIOSDescription } from '../../../interfaces/themes/spacesIOS/index.ts';
import type { ThemeSpacesIOSDarkDescription } from '../../../interfaces/themes/spacesIOSDark/index.ts';
import { darkColors, darkElevation, darkGradient, lightTheme } from '../../base/spaces.ts';

export const spacesIOSTheme: ThemeSpacesIOSDescription = {
	...lightTheme,
	themeName: 'spacesIOS',
	themeNameBase: 'spacesIOS',
	themeInheritsFrom: 'spacesBase',

	sizeBorderRadius: {
		regular: 10,
	},

	// CardScroll component tokens
	sizeCardBorderRadius: {
		regular: 10,
	},
	sizeBasePaddingHorizontal: {
		regular: 12,
	},

	// Switch component
	sizeSwitchHeight: {
		regular: 31,
		compact: 27,
	},
	sizeSwitchWidth: {
		regular: 51,
		compact: 47,
	},
	sizeSwitchPin: {
		regular: 27,
		compact: 23,
	},

	// PanelHeader component
	sizePanelHeaderHeight: {
		compact: 52,
		regular: 52,
	},

	// Miscellaneous
	animationEasingPlatform: 'cubic-bezier(0.36, 0.66, 0.04, 1)',
};

export const spacesIOSThemeDark: ThemeSpacesIOSDarkDescription = {
	...spacesIOSTheme,
	...darkColors,
	...darkGradient,
	...darkElevation,
	themeName: 'spacesIOSDark',
	themeNameBase: 'spacesIOS',
	themeInheritsFrom: 'spacesBaseDark',
	colorsScheme: 'dark',
};
