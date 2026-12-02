import { describe, expect, it } from 'vitest';
import { withRefTag } from '@/lib/tracking';

/**
 * The tag used to sit after a blank line at the end of the message, which is
 * exactly the part customers delete before sending. It now rides on the opening
 * line; these cases pin that placement so a future copy change cannot quietly
 * move it back.
 */
describe('withRefTag', () => {
  it('puts the tag on the opening line', () => {
    expect(withRefTag('Halo Geserin', '[Ref: G-8FQ2XK9]')).toBe(
      'Halo Geserin [Ref: G-8FQ2XK9]',
    );
  });

  it('leaves the rest of a multi-line message untouched', () => {
    expect(withRefTag('Halo Geserin\nRute: Semarang → Jakarta', '[Ref: G-8FQ2XK9]')).toBe(
      'Halo Geserin [Ref: G-8FQ2XK9]\nRute: Semarang → Jakarta',
    );
  });

  it('keeps the old trailing form when the message has no first line', () => {
    expect(withRefTag('', '[Ref: ORGANIC]')).toBe('\n\n[Ref: ORGANIC]');
  });

  it('drops leading blank lines rather than leaving the tag orphaned', () => {
    expect(withRefTag('\nHalo', '[Ref: ORGANIC]')).toBe('[Ref: ORGANIC]\nHalo');
  });
});
