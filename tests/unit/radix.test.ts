import { describe, expect, it } from 'vitest';

import {
  bitsNeeded,
  convertBase,
  formatInBase,
  parseInBase,
  twosComplement,
} from '@/lib/converters/number-base/radix';

describe('Radix converter', () => {
  describe('decimal to binary', () => {
    it('converts common values', () => {
      expect(convertBase('0', 10, 2)).toEqual({ ok: true, value: '0' });
      expect(convertBase('45', 10, 2)).toEqual({ ok: true, value: '101101' });
      expect(convertBase('156', 10, 2)).toEqual({ ok: true, value: '10011100' });
      expect(convertBase('255', 10, 2)).toEqual({ ok: true, value: '11111111' });
    });

    it('accepts thousands separators', () => {
      expect(convertBase('1,000,000', 10, 2)).toEqual({
        ok: true,
        value: '11110100001001000000',
      });
    });

    it('keeps the minus sign for negative numbers', () => {
      expect(convertBase('-5', 10, 2)).toEqual({ ok: true, value: '-101' });
    });

    it('can group bits in blocks of four', () => {
      expect(convertBase('156', 10, 2, { group: true })).toEqual({
        ok: true,
        value: '1001 1100',
      });
    });

    it('converts numbers above the safe integer limit exactly', () => {
      const result = convertBase('9007199254740993', 10, 2);

      expect(result).toEqual({
        ok: true,
        value: (BigInt('9007199254740993')).toString(2),
      });
    });
  });

  describe('binary to decimal', () => {
    it('converts common values', () => {
      expect(convertBase('10011100', 2, 10)).toEqual({ ok: true, value: '156' });
      expect(convertBase('11010110', 2, 10)).toEqual({ ok: true, value: '214' });
    });

    it('accepts a 0b prefix, spaces and a minus sign', () => {
      expect(convertBase('0b1011', 2, 10)).toEqual({ ok: true, value: '11' });
      expect(convertBase('1011 0101', 2, 10)).toEqual({ ok: true, value: '181' });
      expect(convertBase('-1010', 2, 10)).toEqual({ ok: true, value: '-10' });
    });

    it('explains invalid binary digits', () => {
      const result = parseInBase('102', 2);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toContain('only the digits 0 and 1');
      }
    });
  });

  describe('octal', () => {
    it('converts decimal to octal', () => {
      expect(convertBase('500', 10, 8)).toEqual({ ok: true, value: '764' });
      expect(convertBase('156', 10, 8)).toEqual({ ok: true, value: '234' });
      expect(convertBase('493', 10, 8)).toEqual({ ok: true, value: '755' });
      expect(convertBase('420', 10, 8)).toEqual({ ok: true, value: '644' });
      expect(convertBase('512', 10, 8)).toEqual({ ok: true, value: '1000' });
    });

    it('converts octal to decimal', () => {
      expect(convertBase('754', 8, 10)).toEqual({ ok: true, value: '492' });
      expect(convertBase('0o17', 8, 10)).toEqual({ ok: true, value: '15' });
      expect(convertBase('777', 8, 10)).toEqual({ ok: true, value: '511' });
    });

    it('rejects the digits 8 and 9 with a clear message', () => {
      const result = parseInBase('789', 8);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toContain('8 and 9');
      }
    });
  });

  describe('input handling', () => {
    it('asks for input when it is empty', () => {
      const result = parseInBase('   ', 10);

      expect(result).toEqual({ ok: false, error: 'Enter a decimal number.' });
    });

    it('rejects fractions', () => {
      const result = parseInBase('3.5', 10);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toContain('whole numbers');
      }
    });

    it('rejects a prefix with no digits', () => {
      expect(parseInBase('0b', 2).ok).toBe(false);
    });

    it('rejects input that is too long', () => {
      const result = parseInBase('1'.repeat(2001), 2);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toContain('too long');
      }
    });

    it('formats hexadecimal in upper or lower case', () => {
      expect(formatInBase(BigInt(255), 16)).toBe('FF');
      expect(formatInBase(BigInt(255), 16, { uppercase: false })).toBe('ff');
    });
  });

  describe('bitsNeeded', () => {
    it('counts the binary digits required', () => {
      expect(bitsNeeded(BigInt(0))).toBe(1);
      expect(bitsNeeded(BigInt(255))).toBe(8);
      expect(bitsNeeded(BigInt(256))).toBe(9);
      expect(bitsNeeded(BigInt(-5))).toBe(3);
    });
  });

  describe('twosComplement', () => {
    it('uses the smallest standard width', () => {
      expect(twosComplement(BigInt(-5))).toEqual({ bits: 8, binary: '11111011' });
      expect(twosComplement(BigInt(-1))).toEqual({ bits: 8, binary: '11111111' });
      expect(twosComplement(BigInt(-128))).toEqual({ bits: 8, binary: '10000000' });
      expect(twosComplement(BigInt(127))).toEqual({ bits: 8, binary: '01111111' });
    });

    it('moves to 16 bits when 8 are not enough', () => {
      expect(twosComplement(BigInt(128))).toEqual({
        bits: 16,
        binary: '0000000010000000',
      });
      expect(twosComplement(BigInt(-129))).toEqual({
        bits: 16,
        binary: '1111111101111111',
      });
    });

    it('returns null above 64 bits', () => {
      expect(twosComplement(BigInt(2) ** BigInt(64))).toBeNull();
    });
  });
});