import { capitalize } from '../../../build/helpers/capitalize.ts';
import type {
	CustomMediaByViewport,
	CustomMediaByViewportUnion,
} from '../../../interfaces/general/tools/customMedia.ts';
import type { Breakpoints } from '../../../interfaces/general/tools/index.ts';
import type {
	DefaultViewports,
	Viewports,
	ViewportsTuple,
} from '../../../interfaces/general/tools/viewports.ts';
import { viewports } from '../../../interfaces/general/tools/viewports.ts';

export const getUsingViewports = <Vt extends ViewportsTuple>(
	breakpoints: Breakpoints<Vt>['breakpoints'],
): Vt => {
	const usingViewports: Vt[number][] = Object.keys(breakpoints) as (keyof typeof breakpoints)[];

	return usingViewports.sort((a, b) =>
		viewports.indexOf(a) > viewports.indexOf(b) ? 1 : -1,
	) as Vt;
};

export const getCustomMediaKey = <Vt extends ViewportsTuple = DefaultViewports>(
	layoutName: Viewports,
	rule?: 'to' | 'from',
): CustomMediaByViewportUnion<Vt> =>
	`width${rule ? capitalize(rule) : ''}${capitalize(
		layoutName,
	)}` as any as CustomMediaByViewportUnion<Vt>;

export function processCustomMedia<Vt extends ViewportsTuple = DefaultViewports>({
	breakpoints,
}: Pick<Breakpoints<Vt>, 'breakpoints'>): CustomMediaByViewport<Vt> {
	if (!breakpoints || Object.keys(breakpoints).length === 1) {
		return {} as CustomMediaByViewport<Vt>;
	}

	// breakpoints filtered and sorted by viewport size
	const usingViewports = getUsingViewports<Vt>(breakpoints);

	const result: Partial<CustomMediaByViewport<Vt>> = {};

	usingViewports.forEach((viewport, index, array) => {
		if (viewport !== 'touch') {
			// larger than the current breakpoint
			result[getCustomMediaKey(viewport, 'from')] =
				`(min-width: ${breakpoints[viewport].breakpoint}px)`;

			// between the current and the next breakpoint
			result[getCustomMediaKey(viewport)] = `(min-width: ${
				breakpoints[viewport].breakpoint
			}px) and (max-width: ${(breakpoints[array[index + 1]]?.breakpoint ?? 0) - 1}px)`;
		}

		if (viewport === 'touch') {
			// smaller than the next one
			result[getCustomMediaKey(viewport)] = `(max-width: ${
				breakpoints[array[index + 1]].breakpoint - 1
			}px)`;
		}

		const isLastKey = index === usingViewports.length - 1;

		if (!isLastKey) {
			// width up to the next breakpoint
			result[getCustomMediaKey(viewport, 'to')] = `(max-width: ${
				breakpoints[array[index + 1]].breakpoint - 1
			}px)`;
		}

		if (isLastKey) {
			// larger than the current one
			result[getCustomMediaKey(viewport)] = `(min-width: ${breakpoints[viewport].breakpoint}px)`;
		}
	});

	return result as CustomMediaByViewport<Vt>;
}
