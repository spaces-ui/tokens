/**
 * Array of possible breakpoints (viewports)
 *
 * Order matters
 */
export const viewports = [
	'touch',
	'tablet',
	'desktopS',
	'desktopM',
	'desktopL',
	'desktopXL',
] as const;

export type Mutable<T> = {
	-readonly [P in keyof T]: T[P] extends ReadonlyArray<infer U> ? U[] : T[P];
};

export type ViewportsOrdered = Mutable<typeof viewports>;
export type ViewportsTuple = ViewportsOrdered[number][];

/**
 * Union type of all possible Viewports
 */
export type Viewports = ViewportsTuple[number];

/**
 * default viewports
 */
export type DefaultViewports = ['touch', 'desktopS'];
