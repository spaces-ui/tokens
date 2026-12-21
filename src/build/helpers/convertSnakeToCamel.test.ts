import * as assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { convertSnakeToCamel } from './convertSnakeToCamel.ts';

describe('convertSnakeToCamel', () => {
	test('convert empty string', () => {
		assert.equal(convertSnakeToCamel(''), '');
	});

	test('replaces prefix', () => {
		assert.equal(convertSnakeToCamel('--spaces--'), '');
	});

	test('replaces prefix and converts to lower case', () => {
		assert.equal(convertSnakeToCamel('--spaces--Test'), 'test');
	});

	test('replaces prefix and converts to camel case', () => {
		assert.equal(convertSnakeToCamel('--spaces--Test_var'), 'testVar');
	});
});
