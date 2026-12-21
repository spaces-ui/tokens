/**
 * A type that returns the difference between two objects
 */
export type Diff<T, U> = T extends U ? never : T;

/**
 * Get the size of a tuple
 */
export type GetLength<T extends readonly any[]> = T['length'];

/**
 * Get a tuple WITHOUT its first element
 */
export type DropFirstInTuple<T extends readonly any[]> = ((...args: T) => any) extends (
	arg: any,
	...rest: infer U
) => any
	? U
	: T;

/**
 * A type that gets the last element of a tuple
 */
export type GetLast<T extends readonly any[]> = T[GetLength<DropFirstInTuple<T>>];

/**
 * A type that deeply changes number properties to number | string
 */
export type StringifyObject<Base> = {
	[Key in keyof Base]: Base[Key] extends number
		? number | string
		: Base[Key] extends Record<string, any>
			? StringifyObject<Base[Key]>
			: Base[Key];
};

/**
 * Like Partial, but deep.
 */
export type DeepPartial<T> = T extends object
	? {
			[P in keyof T]?: DeepPartial<T[P]>;
		}
	: T;
