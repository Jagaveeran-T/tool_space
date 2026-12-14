import type { Base } from '@/lib/converters/number-base/radix';

export type RadixMode =
  | 'decimal-to-binary'
  | 'binary-to-decimal'
  | 'decimal-to-octal'
  | 'octal-to-decimal';

export type RadixModeConfig = {
  path: string;
  name: string;
  from: Base;
  to: Base;
  /** <title> text. The site name is added by the layout template. */
  pageTitle: string;
  metaDescription: string;
  /** Short paragraph under the page heading. */
  intro: string;
  inputLabel: string;
  placeholder: string;
  outputLabel: string;
  inputMode: 'numeric' | 'text';
  examples: string[];
  switchHref: string;
  switchLabel: string;
};

export const RADIX_MODES: Record<RadixMode, RadixModeConfig> = {
  'decimal-to-binary': {
    path: '/converters/decimal-to-binary',
    name: 'Decimal to Binary Converter',
    from: 10,
    to: 2,
    pageTitle: 'Decimal to Binary Converter - Base 10 to Base 2',
    metaDescription:
      'Free decimal to binary converter. Turn any whole number into binary instantly, with bit count, octal, hex and two’s complement for negative numbers.',
    intro:
      'Convert a decimal number to binary instantly. Works with very large and negative numbers, and also shows the bit count, octal, hexadecimal and two’s complement form.',
    inputLabel: 'Decimal number',
    placeholder: 'Enter a decimal number, for example 156',
    outputLabel: 'Binary result',
    inputMode: 'numeric',
    examples: ['10', '45', '156', '255', '-5'],
    switchHref: '/converters/binary-to-decimal',
    switchLabel: 'Binary to Decimal Converter',
  },
  'binary-to-decimal': {
    path: '/converters/binary-to-decimal',
    name: 'Binary to Decimal Converter',
    from: 2,
    to: 10,
    pageTitle: 'Binary to Decimal Converter - Base 2 to Base 10',
    metaDescription:
      'Free binary to decimal converter. Turn binary numbers into decimal instantly. Spaces and a 0b prefix are accepted, with octal and hex shown too.',
    intro:
      'Convert a binary number to decimal instantly. Spaces between groups and a 0b prefix are accepted, and the result is also shown in octal and hexadecimal.',
    inputLabel: 'Binary number',
    placeholder: 'Enter a binary number, for example 10011100',
    outputLabel: 'Decimal result',
    inputMode: 'text',
    examples: ['1010', '101101', '10011100', '1111 1111', '0b11010110'],
    switchHref: '/converters/decimal-to-binary',
    switchLabel: 'Decimal to Binary Converter',
  },
  'decimal-to-octal': {
    path: '/converters/decimal-to-octal',
    name: 'Decimal to Octal Converter',
    from: 10,
    to: 8,
    pageTitle: 'Decimal to Octal Converter - Base 10 to Base 8',
    metaDescription:
      'Free decimal to octal converter. Convert whole numbers to octal instantly, handy for Unix file permissions, with binary and hex results shown too.',
    intro:
      'Convert a decimal number to octal instantly. Useful for Unix file permissions such as 755 and 644, and the result is also shown in binary and hexadecimal.',
    inputLabel: 'Decimal number',
    placeholder: 'Enter a decimal number, for example 493',
    outputLabel: 'Octal result',
    inputMode: 'numeric',
    examples: ['8', '64', '420', '493', '511'],
    switchHref: '/converters/octal-to-decimal',
    switchLabel: 'Octal to Decimal Converter',
  },
  'octal-to-decimal': {
    path: '/converters/octal-to-decimal',
    name: 'Octal to Decimal Converter',
    from: 8,
    to: 10,
    pageTitle: 'Octal to Decimal Converter - Base 8 to Base 10',
    metaDescription:
      'Free octal to decimal converter. Convert octal numbers such as 755 or 0o17 to decimal instantly, with binary and hex results and clear error messages.',
    intro:
      'Convert an octal number to decimal instantly. An optional 0o prefix is accepted, and the result is also shown in binary and hexadecimal.',
    inputLabel: 'Octal number',
    placeholder: 'Enter an octal number, for example 755',
    outputLabel: 'Decimal result',
    inputMode: 'text',
    examples: ['17', '100', '377', '644', '0o755'],
    switchHref: '/converters/decimal-to-octal',
    switchLabel: 'Decimal to Octal Converter',
  },
};