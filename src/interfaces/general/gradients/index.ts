// TODO: a proper type instead of unknown (fix "Type instantiation is excessively deep and possibly infinite")
export type GradientPoints = string | unknown;

export interface Gradients {
	/**
	 * @desc Black gradient parameters
	 * @tags gradient
	 * @deprecated use gradient or gradientTint
	 */
	// TODO [>=5]: remove as unneeded
	gradientBlack: GradientPoints;

	/**
	 * @desc White gradient parameters
	 * @tags gradient
	 * @deprecated use gradient or gradientTint
	 */
	// TODO [>=5]: remove as unneeded
	gradientWhite: GradientPoints;

	/**
	 * @desc Neutral gradient parameters
	 * @tags gradient
	 */
	gradientTint: GradientPoints;
	/**
	 * @desc Default gradient parameters
	 * @tags gradient
	 */
	gradient: GradientPoints;
}
