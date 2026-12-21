import type { DefaultViewports, ViewportsTuple } from './viewports.ts';

/**
 * Structure of an adaptive variable.
 * The default state, regular, is required;
 * other states may override the variable fully or
 * partially if it is an object
 */
export type Adaptive<T> = {
	/**
	 * the main value
	 */
	regular: T;

	/**
	 * Possible adaptive extensions of the token follow
	 * Use them bottom-up, following the comments
	 */
	compactX?: Partial<T>;
	compact?: Partial<T>;
	/* regular: T */
	large?: Partial<T>;
	largeX?: Partial<T>;
	largeXX?: Partial<T>;
};

export const adaptiveKeys: (keyof Adaptive<any>)[] = [
	'regular',
	'compactX',
	'compact',
	'large',
	'largeX',
	'largeXX',
];

/**
 * Breakpoints used in the theme (optional); without them the theme is effectively flat
 */
export type Breakpoints<Vt extends ViewportsTuple = DefaultViewports> = {
	breakpoints?: {
		[key in Vt[number]]: {
			breakpoint: key extends Vt[0] ? 0 : number;
			adaptiveValue: keyof Adaptive<any>;
		};
	};
};

/*
 * Below is an example of breakpoints and transition rules between them for adaptive variables
 * It is mostly used by paradigm themes (historically) and is not part of the main theme
 * However, if you need a theme whose variables switch between states automatically,
 * plus other things such as media query rules, specify this section
const exampleBreakpoints: Breakpoints<['touch', 'tablet', 'desktopS']> = {
	breakpoints: {
		touch: {
			breakpoint: 0,
			adaptiveValue: 'compact',
		},
		tablet: {
			breakpoint: 768,
			adaptiveValue: 'compact',
		},
		desktopS: {
			breakpoint: 1024,
			adaptiveValue: 'regular',
		},
	},
};
*/
