import { describe, expect, it } from 'vitest';

import { textListSchema } from '../shared-schemas';

const lines = textListSchema('Achievements', { split: 'lines', maxItems: 3, maxLength: 20 });
const commas = textListSchema('Technologies', { split: 'commas', maxItems: 5, maxLength: 20 });

describe('textListSchema', () => {
  it('splits lines, trims, and drops blanks; commas stay inside a line', () => {
    expect(lines.parse('Shipped A, then B\r\n\n  Led C  \n')).toEqual(['Shipped A, then B', 'Led C']);
  });

  it('splits on commas and new lines for tag lists', () => {
    expect(commas.parse('React, Next.js\nAWS,')).toEqual(['React', 'Next.js', 'AWS']);
  });

  it('accepts an array and treats a missing value as empty', () => {
    expect(lines.parse([' a ', ''])).toEqual(['a']);
    expect(lines.parse(undefined)).toEqual([]);
  });

  it('rejects too many items and over-long items', () => {
    expect(lines.safeParse('a\nb\nc\nd').success).toBe(false);
    expect(lines.safeParse('x'.repeat(21)).success).toBe(false);
  });
});
