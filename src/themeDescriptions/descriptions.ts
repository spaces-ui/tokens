import type { Theme } from '../interfaces/general/index.ts';

export type Description = {
	category: string;
	type?: string;
	text: string;
};

type DescriptionList = {
	[Key in keyof Partial<Theme>]: Description;
};

// todo: describe all variables in this format
const descriptions: DescriptionList = {
	sizeBadgeXL: {
		category: 'size',
		type: 'avatars',
		text: 'XL avatar badge size',
	},
};

export default descriptions;
