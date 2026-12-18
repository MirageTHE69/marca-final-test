import RiotLegalPage, { legalMetadata } from '@/components/v2/RiotLegalPage';

export const metadata = legalMetadata('privacy-policy');

export default function Page() {
  return <RiotLegalPage slug="privacy-policy" />;
}
