import type { Metadata } from 'next';

import BreadcrumbStructuredData from '@/components/seo/BreadcrumbStructuredData';
import RelatedGuides from '@/components/tools/RelatedGuides';
import { SITE_CONFIG } from '@/lib/constants';

import {
  BinaryToDecimalGuide,
  DecimalToBinaryGuide,
  DecimalToOctalGuide,
  OctalToDecimalGuide,
} from './RadixGuides';
import RadixConverter from './RadixConverter';
import { RADIX_MODES, type RadixMode } from './radix-modes';

const GUIDES: Record<RadixMode, () => React.JSX.Element> = {
  'decimal-to-binary': DecimalToBinaryGuide,
  'binary-to-decimal': BinaryToDecimalGuide,
  'decimal-to-octal': DecimalToOctalGuide,
  'octal-to-decimal': OctalToDecimalGuide,
};

/** Page metadata for one of the four converter pages. */
export function radixMetadata(mode: RadixMode): Metadata {
  const config = RADIX_MODES[mode];
  const url = `${SITE_CONFIG.url}${config.path}`;

  return {
    title: config.pageTitle,
    description: config.metaDescription,
    alternates: { canonical: config.path },
    openGraph: {
      title: config.pageTitle,
      description: config.metaDescription,
      url,
      siteName: SITE_CONFIG.name,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: config.pageTitle,
      description: config.metaDescription,
    },
  };
}

/** Shared page body: heading, converter, written guide and structured data. */
export default function RadixPage({ mode }: { mode: RadixMode }) {
  const config = RADIX_MODES[mode];
  const Guide = GUIDES[mode];
  const pageUrl = `${SITE_CONFIG.url}${config.path}`;

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: config.name,
    url: pageUrl,
    description: config.metaDescription,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript enabled',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema).replace(/</g, '\\u003c'),
        }}
      />

      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.url },
          { name: 'Converters', url: `${SITE_CONFIG.url}/converters` },
          { name: config.name, url: pageUrl },
        ]}
      />

      <div className="container-main py-12 sm:py-16">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Free Online Converter
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {config.name}
          </h1>

          <p className="mt-4 leading-7 text-muted-foreground">
            {config.intro}
          </p>
        </div>

        <RadixConverter mode={mode} />

        <div className="mx-auto max-w-4xl">
          <Guide />
          <RelatedGuides toolId={mode} />
        </div>
      </div>
    </>
  );
}