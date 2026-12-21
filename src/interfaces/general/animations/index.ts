import type { Property } from 'csstype';

/**
 * Variables for animation parameters
 */
export interface Animations {
	/**
	 * @desc Default animation curve parameters
	 * @tags animation
	 */
	animationEasingDefault: Property.TransitionTimingFunction;

	/**
	 * @desc Platform-specific animation curve parameters
	 * @tags animation
	 */
	animationEasingPlatform: Property.TransitionTimingFunction;

	/**
	 * @desc Animation duration (minimum)
	 * @tags animation
	 */
	animationDurationS: string;

	/**
	 * @desc Animation duration (medium)
	 * @tags animation
	 */
	animationDurationM: string;

	/**
	 * @desc Animation duration (maximum)
	 * @tags animation
	 */
	animationDurationL: string;
}
