/**
 * Whole-number conversion between binary, octal, decimal and hexadecimal.
 *
 * Built on BigInt, so very large numbers convert exactly. Negative numbers
 * keep a minus sign (-5 is -101 in binary). Use twosComplement() to get the
 * fixed-width form that computers store.
 */

import {
  MAX_INPUT_LENGTH,
  groupDigits,
  toBase,
  type Base,
  type ConversionResult,
  type ParseResult,
} from '@/lib/converters/number-base/number-base';

export type { Base };

export const BASE_NAMES: Record<Base, string> = {
  2: 'binary',
  8: 'octal',
  10: 'decimal',
  16: 'hexadecimal',
};

const DIGIT_PATTERNS: Record<Base, RegExp> = {
  2: /^[01]+$/,
  8: /^[0-7]+$/,
  10: /^\d+$/,
  16: /^[0-9a-fA-F]+$/,
};

const PREFIXES: Record<Base, RegExp | null> = {
  2: /^0b/i,
  8: /^0o/i,
  10: null,
  16: /^0x/i,
};

const BIGINT_PREFIX: Record<Base, string> = {
  2: '0b',
  8: '0o',
  10: '',
  16: '0x',
};

const WIDTHS = [8, 16, 32, 64] as const;

function invalidDigitsMessage(base: Base, digits: string): string {
  if (base === 2) {
    return /^[0-9]+$/.test(digits)
      ? 'Binary numbers use only the digits 0 and 1.'
      : 'Use only 0 and 1. Spaces, underscores and a 0b prefix are allowed.';
  }

  if (base === 8) {
    return /^[0-9]+$/.test(digits)
      ? 'Octal numbers use only the digits 0 to 7. The digits 8 and 9 are not valid.'
      : 'Use only the digits 0 to 7. Spaces, underscores and a 0o prefix are allowed.';
  }

  if (base === 16) {
    return 'Use only the hex digits 0-9 and A-F. An optional 0x prefix is allowed.';
  }

  return 'Use only the digits 0-9, with an optional minus sign at the start.';
}

/** Reads a whole number written in the given base. */
export function parseInBase(input: string, base: Base): ParseResult {
  if (input.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      error: `The input is too long. Use at most ${MAX_INPUT_LENGTH.toLocaleString('en-US')} characters.`,
    };
  }

  // Spaces and underscores are ignored. Commas are ignored for decimal only.
  const cleaned = input.trim().replace(base === 10 ? /[\s_,]/g : /[\s_]/g, '');

  if (cleaned === '') {
    return { ok: false, error: `Enter a ${BASE_NAMES[base]} number.` };
  }

  if (/^[+-]?[0-9a-fA-F]*\.[0-9a-fA-F]*$/.test(cleaned)) {
    return {
      ok: false,
      error:
        'Only whole numbers are supported. Remove the point and anything after it.',
    };
  }

  const negative = cleaned.startsWith('-');
  const unsigned =
    negative || cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;

  const prefix = PREFIXES[base];
  const digits = prefix ? unsigned.replace(prefix, '') : unsigned;

  if (digits === '') {
    return {
      ok: false,
      error: `Enter the ${BASE_NAMES[base]} digits after the prefix.`,
    };
  }

  if (!DIGIT_PATTERNS[base].test(digits)) {
    return { ok: false, error: invalidDigitsMessage(base, digits) };
  }

  const magnitude = BigInt(`${BIGINT_PREFIX[base]}${digits}`);

  return { ok: true, value: negative ? -magnitude : magnitude };
}

export type FormatOptions = {
  /** Show A-F instead of a-f for hexadecimal. Defaults to true. */
  uppercase?: boolean;
  /** Group digits (binary in 4s, others in 3s) with spaces or commas. */
  group?: boolean;
};

/** Writes a BigInt in the given base. */
export function formatInBase(
  value: bigint,
  base: Base,
  options: FormatOptions = {},
): string {
  const { uppercase = true, group = false } = options;
  let text = toBase(value, base);

  if (base === 16 && uppercase) {
    text = text.toUpperCase();
  }

  if (!group) {
    return text;
  }

  if (base === 2) return groupDigits(text, 4, ' ');
  if (base === 10) return groupDigits(text, 3, ',');
  if (base === 16) return groupDigits(text, 4, ' ');

  return groupDigits(text, 3, ' ');
}

/** Text in one base, text out in another. Example: ("255", 10, 2) gives "11111111". */
export function convertBase(
  input: string,
  from: Base,
  to: Base,
  options: FormatOptions = {},
): ConversionResult {
  const parsed = parseInBase(input, from);

  if (!parsed.ok) {
    return parsed;
  }

  return { ok: true, value: formatInBase(parsed.value, to, options) };
}

/** Number of binary digits needed for the size of the number (0 needs 1). */
export function bitsNeeded(value: bigint): number {
  const magnitude = value < BigInt(0) ? -value : value;

  return magnitude === BigInt(0) ? 1 : magnitude.toString(2).length;
}

/**
 * Two's complement form of a number in the smallest standard width
 * (8, 16, 32 or 64 bits) that can hold it. Returns null if it needs more
 * than 64 bits.
 */
export function twosComplement(
  value: bigint,
): { bits: number; binary: string } | null {
  for (const bits of WIDTHS) {
    const limit = BigInt(1) << BigInt(bits - 1);

    if (value >= -limit && value < limit) {
      const stored = value < BigInt(0) ? (BigInt(1) << BigInt(bits)) + value : value;

      return { bits, binary: stored.toString(2).padStart(bits, '0') };
    }
  }

  return null;
}