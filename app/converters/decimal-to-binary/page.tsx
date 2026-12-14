import RadixPage, {
  radixMetadata,
} from '@/components/converters/number-base/RadixPage';

export const metadata = radixMetadata('decimal-to-binary');

export default function DecimalToBinaryPage() {
  return <RadixPage mode="decimal-to-binary" />;
}