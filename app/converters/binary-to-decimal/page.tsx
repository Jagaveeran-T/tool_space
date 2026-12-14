import RadixPage, {
  radixMetadata,
} from '@/components/converters/number-base/RadixPage';

export const metadata = radixMetadata('binary-to-decimal');

export default function BinaryToDecimalPage() {
  return <RadixPage mode="binary-to-decimal" />;
}