import { compileJSON } from '../../../build/compilers/json/compileJSON.ts';
import type { Theme } from '../../../interfaces/general/index.ts';

/**
 * Compiles a string with the ts form of a theme
 */
export const compileTypeScript = <T = Theme>(theme: T): string => {
	const jsonTheme = compileJSON<T>(theme);

	return `import type { $$InterfaceName$$ } from '$$InterfaceURL$$';

const theme: $$InterfaceName$$ = ${jsonTheme};

export default theme;
export { $$InterfaceName$$ };
`;
};
