import type { Theme } from '../../../interfaces/general/index.ts';

/**
 * Compiles theme json
 */
export const compileJSON = <T = Theme>(theme: T): string => {
	return JSON.stringify(theme, null, '\t');
};
