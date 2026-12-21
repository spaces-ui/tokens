import type { Property } from 'csstype';

export interface Elevation {
	/**
	 * @desc Shadow parameters, level 4
	 * @tags elevation
	 */
	elevation4: Property.BoxShadow;

	/**
	 * @desc Shadow parameters, level 3
	 * @tags elevation
	 */
	elevation3: Property.BoxShadow;

	/**
	 * @desc Shadow parameters, level 2
	 * @tags elevation
	 */
	elevation2: Property.BoxShadow;

	/**
	 * @desc Shadow parameters, level 1. The smallest
	 * @tags elevation
	 */
	elevation1: Property.BoxShadow;

	/**
	 * @desc Shadow parameters, level 1. The smallest. Inverted.
	 *       For elements that appear at the bottom of the window
	 * @tags elevation
	 */
	elevation1InvertY: Property.BoxShadow;
}
