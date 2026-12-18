import RiotLegalPage, { legalMetadata } from '@/components/v2/RiotLegalPage';

export const metadata = legalMetadata('cancellation-policy');

export default function Page() {
  return <RiotLegalPage slug="cancellation-policy" />;
}
