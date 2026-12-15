import type { GuideLink } from '@/components/tools/ToolGuide';

const NUMBER_CONVERTER_LINKS: GuideLink[] = [
  { href: '/converters/decimal-to-binary', label: 'Decimal to Binary Converter' },
  { href: '/converters/binary-to-decimal', label: 'Binary to Decimal Converter' },
  { href: '/converters/decimal-to-octal', label: 'Decimal to Octal Converter' },
  { href: '/converters/octal-to-decimal', label: 'Octal to Decimal Converter' },
  { href: '/converters/decimal-to-hex', label: 'Decimal to Hex Converter' },
  { href: '/converters/hex-to-decimal', label: 'Hex to Decimal Converter' },
  { href: '/converters/binary-to-ascii', label: 'Binary to Text Converter' },
];

/**
 * Links to every number converter, minus the page that is showing them.
 * One list keeps the link text identical on every page.
 */
export function numberConverterLinks(currentHref?: string): GuideLink[] {
  return [
    ...NUMBER_CONVERTER_LINKS.filter((link) => link.href !== currentHref),
    { href: '/converters', label: 'All Converters' },
    { href: '/guides', label: 'Number System Guides' },
  ];
}
