import RiotLegalPage, { legalMetadata } from '@/components/v2/RiotLegalPage';

export const metadata = legalMetadata('terms-and-conditions');

export default function Page() {
  return <RiotLegalPage slug="terms-and-conditions" />;
}
