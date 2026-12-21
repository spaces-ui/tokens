import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { stripIndent } from 'common-tags';

import { compileGetDeclarationString } from '../../../../build/compilers/cssVars/jsUtils/compileGetDeclarationString.ts';
import type { ThemeCssVarsWide } from '../../../../interfaces/general/index.ts';
import type { ParadigmThemeCssVarsWide } from '../../../../interfaces/namespaces/paradigm/index.ts';

describe('compileGetDeclarationString', () => {
	it('should work with empty', () => {
		const theme = {};
		assert.equal(
			compileGetDeclarationString(theme as ThemeCssVarsWide),
			stripIndent`
			import {Properties} from 'csstype';

			export function getDeclarationVarString(): string {
				return \`\`;
			}

			export function getDeclarationVarObject(): Properties {
				return {} as Properties;
			}
			`,
		);
	});

	it('should work with any values', () => {
		const theme: Pick<ParadigmThemeCssVarsWide, 'x1' | 'sizePopupBasePadding' | 'colorTextAccent'> =
			{
				x1: {
					name: '--paradigm--x1',
					value: 'val(--paradigm--x1, 4px)',
					originalValue: '4px',
				},

				sizePopupBasePadding: {
					auto: {
						name: '--spaces--size_popup_base_padding',
						value: 'var(--spaces--size_popup_base_padding)',
					},
					compact: {
						name: '--spaces--size_popup_base_padding--compact',
						value: 'var(--spaces--size_popup_base_padding--compact, 16px)',
						originalValue: '16px',
					},
					regular: {
						name: '--spaces--size_popup_base_padding--regular',
						value: 'var(--spaces--size_popup_base_padding--regular, 20px)',
						originalValue: '20px',
					},
				},

				colorTextAccent: {
					normal: {
						name: '--spaces--color_text_accent',
						value: 'val(--spaces--color_text_accent, white)',
						originalValue: 'white',
					},
					hover: {
						name: '--spaces--color_text_accent--hover',
						value: 'val(--spaces--color_text_accent--hover, black)',
						originalValue: 'black',
					},
					active: {
						name: '--spaces--color_text_accent--active',
						value: 'val(--spaces--color_text_accent--active, red)',
						originalValue: 'red',
					},
				},
			};

		assert.equal(
			compileGetDeclarationString(theme as ParadigmThemeCssVarsWide),
			stripIndent`
			import {Properties} from 'csstype';

			export function getDeclarationVarString(): string {
				return \`--paradigm--x1: 4px;--spaces--size_popup_base_padding--compact: 16px;--spaces--size_popup_base_padding--regular: 20px;--spaces--color_text_accent: white;--spaces--color_text_accent--hover: black;--spaces--color_text_accent--active: red;\`;
			}

			export function getDeclarationVarObject(): Properties {
				return {"--paradigm--x1":"4px","--spaces--size_popup_base_padding--compact":"16px","--spaces--size_popup_base_padding--regular":"20px","--spaces--color_text_accent":"white","--spaces--color_text_accent--hover":"black","--spaces--color_text_accent--active":"red"} as Properties;
			}
			`,
		);
	});

	it('should work onlyColorsMode', () => {
		const theme: Pick<ParadigmThemeCssVarsWide, 'x1' | 'sizePopupBasePadding' | 'colorTextAccent'> =
			{
				x1: {
					name: '--paradigm--x1',
					value: 'val(--paradigm--x1, 4px)',
					originalValue: '4px',
				},

				sizePopupBasePadding: {
					auto: {
						name: '--spaces--size_popup_base_padding',
						value: 'var(--spaces--size_popup_base_padding)',
					},
					compact: {
						name: '--spaces--size_popup_base_padding--compact',
						value: 'var(--spaces--size_popup_base_padding--compact, 16px)',
						originalValue: '16px',
					},
					regular: {
						name: '--spaces--size_popup_base_padding--regular',
						value: 'var(--spaces--size_popup_base_padding--regular, 20px)',
						originalValue: '20px',
					},
				},

				colorTextAccent: {
					normal: {
						name: '--spaces--color_text_accent',
						value: 'val(--spaces--color_text_accent, white)',
						originalValue: 'white',
					},
					hover: {
						name: '--spaces--color_text_accent--hover',
						value: 'val(--spaces--color_text_accent--hover, black)',
						originalValue: 'black',
					},
					active: {
						name: '--spaces--color_text_accent--active',
						value: 'val(--spaces--color_text_accent--active, red)',
						originalValue: 'red',
					},
				},
			};

		assert.equal(
			compileGetDeclarationString(theme as ParadigmThemeCssVarsWide, 'onlyColors'),
			stripIndent`
			import {Properties} from 'csstype';

			export function getDeclarationVarColorsString(): string {
				return \`--spaces--color_text_accent: white;--spaces--color_text_accent--hover: black;--spaces--color_text_accent--active: red;\`;
			}

			export function getDeclarationVarColorsObject(): Properties {
				return {"--spaces--color_text_accent":"white","--spaces--color_text_accent--hover":"black","--spaces--color_text_accent--active":"red"} as Properties;
			}
			`,
		);
	});
});
