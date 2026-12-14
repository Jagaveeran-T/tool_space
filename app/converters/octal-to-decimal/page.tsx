import RadixPage, {
  radixMetadata,
} from '@/components/converters/number-base/RadixPage';

export const metadata = radixMetadata('octal-to-decimal');

export default function OctalToDecimalPage() {
  return <RadixPage mode="octal-to-decimal" />;
}