import type { Property } from 'csstype';

import type { ThemeDescription } from '../../interfaces/general/index.ts';
import type { Token } from '../../interfaces/general/tools/tokenValue.ts';
import type { OpacityPoints } from './getGradientPointsFromColor.ts';
import {
	defaultOpacityPoints,
	getGradientPointsFromColor,
	makeGradientPointRaw,
} from './getGradientPointsFromColor.ts';

export type TokenFunction<T extends ThemeDescription> = (theme: Partial<T>) => Token<any, T>;
export type NamedTokenFunction<T extends ThemeDescription> = (
	theme: Partial<T>,
) => [string | undefined, Token<any, T>];

export type OpacityPoint = [number, number];

function readThemeToken(theme: any, token: string): Token<any, any> {
	return theme[token] ?? (theme['colors'] ?? {})[token];
}

/**
 * Substitutes the value of another token.
 * @param token Token name. Tokens of the current theme or of any theme
 * it inherits from can be used.
 */
export function alias<T extends ThemeDescription>(token: string): TokenFunction<T> {
	return (theme) => readThemeToken(theme, token);
}

/**
 * Creates a runtime reference to another theme token and substitutes that token's fallback value.
 * @param token Token name. Tokens of the current theme or of any theme
 * it inherits from can be used.
 */
export function namedAlias<T extends ThemeDescription>(token: string): NamedTokenFunction<T> {
	return (theme) => [token, readThemeToken(theme, token)];
}

/**
 * Creates a runtime reference to another theme token.
 * @param token Token name. Any token available in the page context can be used.
 */
export function staticRef<T>(value: Token<T, any>): T {
	if (typeof value === 'function') {
		throw new Error('Cannot use callable token value in static ref');
	}

	return value;
}

function makeOpacityPoints(count: number): OpacityPoints {
	const result: OpacityPoints = [];

	for (let i = 0; i < count; i++) {
		const percent = Math.round(i * (1 / (count - 1)) * 100);
		result.push([1, percent]);
	}

	return result;
}

export function gradient<T extends ThemeDescription>(
	...stops: (Property.Color | NamedTokenFunction<T>)[]
): TokenFunction<T> {
	const opacityPoints = stops.length > 1 ? makeOpacityPoints(stops.length) : defaultOpacityPoints;
	return (theme) => {
		return opacityPoints
			.map(([pointOpacity, pointCoordinate], index) => {
				const stop = stops[index] ?? stops[stops.length - 1];
				const [stopKey, stopValue] = typeof stop === 'function' ? stop(theme) : [undefined, stop];

				const pointRaw = makeGradientPointRaw(
					stopValue,
					// Bind only stops with the original opacity to the variable
					pointOpacity === 1 ? stopKey : undefined,
				);

				return getGradientPointsFromColor(pointRaw, 1, [[pointOpacity, pointCoordinate]]);
			})
			.join(', ');
	};
}
