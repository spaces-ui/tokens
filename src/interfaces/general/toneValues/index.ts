export interface ToneValues {
	/**
	 * @desc Opacity of disabled elements
	 * @tags opacity
	 */
	opacityDisable: number;

	/**
	 * @desc Opacity of disabled elements that meets accessibility requirements
	 * @tags opacity
	 * @deprecated
	 * Disabled elements do not have to meet contrast accessibility requirements
	 * https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html#inactive-controls
	 */
	opacityDisableAccessibility: number;

	/**
	 * @desc Opacity of pressed elements (when active color variants are not used)
	 * @tags opacity
	 */
	opacityActive: number;
}
