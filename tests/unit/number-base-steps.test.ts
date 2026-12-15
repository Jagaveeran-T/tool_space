import { describe, expect, it } from 'vitest';

import {
  MAX_DIVISION_STEPS,
  buildWorking,
  divisionSteps,
  placeValueTerms,
} from '@/lib/converters/number-base/steps';

describe('divisionSteps', () => {
  it('divides 156 by 2 down to zero', () => {
    const steps = divisionSteps(BigInt(156), 2);

    expect(steps).not.toBeNull();
    expect(steps?.map((s) => s.remainder).join('')).toBe('00111001');
    expect(steps?.[0]).toEqual({ dividend: '156', quotient: '78', remainder: '0' });
    expect(steps?.[steps.length - 1]).toEqual({
      dividend: '1',
      quotient: '0',
      remainder: '1',
    });
  });

  it('gives one step for zero', () => {
    expect(divisionSteps(BigInt(0), 2)).toEqual([
      { dividend: '0', quotient: '0', remainder: '0' },
    ]);
  });

  it('ignores the sign', () => {
    expect(divisionSteps(BigInt(-5), 2)?.length).toBe(3);
  });

  it('returns null for very long tables', () => {
    expect(divisionSteps(BigInt(2) ** BigInt(MAX_DIVISION_STEPS + 5), 2)).toBeNull();
  });
});

describe('placeValueTerms', () => {
  it('adds the place values of 11010110', () => {
    const result = placeValueTerms(BigInt(214), 2);

    expect(result?.digits).toBe('11010110');
    expect(result?.sum).toBe('128 + 64 + 16 + 4 + 2');
    expect(result?.total).toBe('214');
    expect(result?.terms[0]).toEqual({ digit: '1', place: '128', product: '128' });
  });

  it('handles octal 754', () => {
    const result = placeValueTerms(BigInt(492), 8);

    expect(result?.digits).toBe('754');
    expect(result?.sum).toBe('448 + 40 + 4');
    expect(result?.total).toBe('492');
  });

  it('shows 0 for zero', () => {
    expect(placeValueTerms(BigInt(0), 2)?.sum).toBe('0');
  });

  it('returns null above 24 digits', () => {
    expect(placeValueTerms(BigInt(2) ** BigInt(30), 2)).toBeNull();
  });
});

describe('buildWorking', () => {
  it('uses division for decimal to binary and octal', () => {
    const binary = buildWorking(BigInt(156), 10, 2);
    const octal = buildWorking(BigInt(500), 10, 8);

    expect(binary?.kind === 'division' && binary.result).toBe('10011100');
    expect(octal?.kind === 'division' && octal.result).toBe('764');
  });

  it('uses place values for binary and octal to decimal', () => {
    expect(buildWorking(BigInt(214), 2, 10)?.kind).toBe('place-value');
    expect(buildWorking(BigInt(492), 8, 10)?.kind).toBe('place-value');
  });

  it('returns null for other pairs', () => {
    expect(buildWorking(BigInt(255), 10, 16)).toBeNull();
    expect(buildWorking(BigInt(255), 16, 10)).toBeNull();
  });

  it('flags negative input', () => {
    expect(buildWorking(BigInt(-5), 10, 2)?.negative).toBe(true);
  });
});
