import type { ColorDescriptionStatic } from '../../interfaces/general/colors/index.ts';
import { checkAlphaMismatch } from '../../lint/rules/alphaMismatch.ts';

// All checks are listed here
export function checkAllRules(
	token: string,
	value: ColorDescriptionStatic,
	emit: (message: string) => void,
): void {
	checkAlphaMismatch(token, value, emit);
}
