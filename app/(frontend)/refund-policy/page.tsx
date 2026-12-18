import RiotLegalPage, { legalMetadata } from '@/components/v2/RiotLegalPage';

export const metadata = legalMetadata('refund-policy');

export default function Page() {
  return <RiotLegalPage slug="refund-policy" />;
}
