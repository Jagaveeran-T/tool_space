import RadixPage, {
  radixMetadata,
} from '@/components/converters/number-base/RadixPage';

export const metadata = radixMetadata('decimal-to-octal');

export default function DecimalToOctalPage() {
  return <RadixPage mode="decimal-to-octal" />;
}