/**
 * "Show the working" data for the number converters.
 *
 * Decimal to binary/octal is shown as repeated division. Binary/octal to
 * decimal is shown as place values added together. Other combinations
 * return null (no working is shown).
 */

import type { Base } from '@/lib/converters/number-base/number-base';

/** Longest division table that is shown. Longer ones are skipped. */
export const MAX_DIVISION_STEPS = 32;

/** Most digits shown in a place-value table. */
export const MAX_PLACE_DIGITS = 24;

export type DivisionStep = {
  dividend: string;
  quotient: string;
  remainder: string;
};

export type PlaceTerm = {
  digit: string;
  /** Place value as text, for example "128". */
  place: string;
  /** digit × place value as text. */
  product: string;
};

export type Working =
  | {
      kind: 'division';
      base: Base;
      negative: boolean;
      steps: DivisionStep[];
      /** The remainders read from the last step to the first. */
      result: string;
    }
  | {
      kind: 'place-value';
      base: Base;
      negative: boolean;
      digits: string;
      terms: PlaceTerm[];
      /** Non-zero products joined with " + ". */
      sum: string;
      total: string;
    };

const ZERO = BigInt(0);

function absolute(value: bigint): bigint {
  return value < ZERO ? -value : value;
}

/** Repeated division of the number (ignoring its sign) by the base. */
export function divisionSteps(
  value: bigint,
  base: Base,
): DivisionStep[] | null {
  const divisor = BigInt(base);
  const steps: DivisionStep[] = [];
  let current = absolute(value);

  do {
    const quotient = current / divisor;
    const remainder = current % divisor;

    steps.push({
      dividend: current.toString(),
      quotient: quotient.toString(),
      remainder: remainder.toString(base),
    });

    if (steps.length > MAX_DIVISION_STEPS) {
      return null;
    }

    current = quotient;
  } while (current > ZERO);

  return steps;
}

/** Each digit of the number written in `base`, with its place value. */
export function placeValueTerms(
  value: bigint,
  base: Base,
): { digits: string; terms: PlaceTerm[]; sum: string; total: string } | null {
  const digits = absolute(value).toString(base);

  if (digits.length > MAX_PLACE_DIGITS) {
    return null;
  }

  const radix = BigInt(base);
  const terms: PlaceTerm[] = [];
  const nonZero: string[] = [];
  let total = ZERO;

  for (let index = 0; index < digits.length; index += 1) {
    const power = digits.length - 1 - index;
    const place = radix ** BigInt(power);
    const digit = BigInt(parseInt(digits[index], base));
    const product = digit * place;

    total += product;

    terms.push({
      digit: digits[index],
      place: place.toString(),
      product: product.toString(),
    });

    if (product !== ZERO) {
      nonZero.push(product.toString());
    }
  }

  return {
    digits,
    terms,
    sum: nonZero.length > 0 ? nonZero.join(' + ') : '0',
    total: total.toString(),
  };
}

/** Chooses the right kind of working for a conversion, or null. */
export function buildWorking(
  value: bigint,
  from: Base,
  to: Base,
): Working | null {
  const negative = value < ZERO;

  if (from === 10 && (to === 2 || to === 8)) {
    const steps = divisionSteps(value, to);

    if (!steps) return null;

    const result = steps
      .map((step) => step.remainder)
      .reverse()
      .join('');

    return { kind: 'division', base: to, negative, steps, result };
  }

  if (to === 10 && (from === 2 || from === 8)) {
    const parts = placeValueTerms(value, from);

    if (!parts) return null;

    return { kind: 'place-value', base: from, negative, ...parts };
  }

  return null;
}
