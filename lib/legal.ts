/**
 * The site's legal pages: Cancellation, Refund, Privacy and Terms, as
 * supplied by Marca Creatives (last updated 18 December 2026). Each page is a
 * list of blocks: a paragraph, a sub-heading, or a bullet list.
 */
export type LegalBlock = { p: string } | { h: string } | { ul: string[] };

export type LegalPage = {
  slug: string;
  title: string;
  /** Short name for the page tabs and the footer. */
  short: string;
  description: string;
  updated: string;
  blocks: LegalBlock[];
};

const UPDATED = '18 December 2026';

export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    short: 'Privacy',
    description: 'How Marca Creatives collects, uses, shares and protects your personal and business information.',
    updated: UPDATED,
    blocks: [
      { p: 'Marca Creatives respects your privacy and is committed to protecting your personal and business information.' },
      { h: 'Information collection and usage' },
      {
        p: 'We may collect your name, email address, phone number, business details, billing information and website usage data to respond to enquiries, deliver services, process payments and improve our services.',
      },
      { h: 'Information sharing and security' },
      {
        p: 'We do not sell personal information. Necessary information may be shared with authorised employees, service providers, payment gateways or legal authorities where required.',
      },
      { p: 'We take reasonable measures to protect personal information, account credentials and confidential business data.' },
      { h: 'Cookies and third-party services' },
      {
        p: 'Our website may use cookies and analytics tools to improve user experience. Third-party platforms and payment gateways are governed by their respective privacy policies.',
      },
      { h: 'Data rights' },
      {
        p: 'You may request access, correction or deletion of your personal information, withdraw consent or raise privacy-related concerns, subject to applicable law.',
      },
      { p: 'We retain information only as reasonably necessary for service delivery, business records and legal obligations.' },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms and Conditions',
    short: 'Terms',
    description: 'The terms that apply when you use the Marca Creatives website or engage our services.',
    updated: UPDATED,
    blocks: [
      { p: 'By using our website or engaging the services of Marca Creatives, you agree to the following terms.' },
      { h: 'Services and payments' },
      {
        ul: [
          'The scope, deliverables, pricing and timelines shall be governed by the agreed proposal or service agreement.',
          'Services shall ordinarily commence upon receipt of the agreed advance payment.',
          'Additional services, revisions and production requirements may attract additional charges.',
          'Marca Creatives reserves the right to suspend services due to overdue payments.',
        ],
      },
      { h: 'Client responsibilities' },
      {
        p: "Clients must provide accurate information, necessary approvals, account access and timely feedback. Delays from the client's end may affect project timelines.",
      },
      { h: 'Intellectual property' },
      {
        p: 'Ownership or usage rights of final deliverables shall be granted as specified in the service agreement upon full payment. Raw footage, source files and editable project files are not included unless agreed upon in writing.',
      },
      { h: 'Confidentiality and portfolio' },
      {
        p: 'Marca Creatives shall respect client confidentiality and may showcase approved client work for portfolio and promotional purposes, subject to necessary permissions.',
      },
      { h: 'Performance disclaimer' },
      { p: 'Marca Creatives does not guarantee specific followers, subscribers, views, engagement, leads, sales or advertising returns.' },
      { h: 'Exclusivity' },
      { p: 'Industry-specific or geographical exclusivity is not included unless separately agreed upon in writing.' },
      { h: 'Limitation of liability' },
      {
        p: 'Marca Creatives shall not be liable for indirect losses, third-party platform disruptions or circumstances beyond its reasonable control, to the extent permitted by law.',
      },
      { h: 'Governing law' },
      { p: 'These terms are governed by the laws of India, with jurisdiction in Vadodara, Gujarat, subject to applicable statutory rights.' },
      { p: 'Any separately signed service agreement shall take precedence over these general terms, subject to applicable law.' },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    short: 'Refunds',
    description: 'When payments to Marca Creatives can be refunded, and how refunds are processed.',
    updated: UPDATED,
    blocks: [
      {
        p: 'Due to the customised nature of our services, payments for completed work and non-recoverable project expenses are generally non-refundable.',
      },
      {
        ul: [
          'Refunds may be considered for duplicate payments, excess payments or failure to deliver agreed services.',
          'Advance payments are subject to deductions for work completed and expenses already incurred.',
          'Refunds will not be provided solely due to unmet expectations regarding views, followers, engagement, leads or sales, provided the agreed services have been delivered.',
          'Approved refunds will be initiated within 7–10 business days through the original payment method, wherever possible.',
          'All refunds are subject to the applicable service agreement and statutory consumer rights.',
        ],
      },
    ],
  },
  {
    slug: 'cancellation-policy',
    title: 'Cancellation Policy',
    short: 'Cancellation',
    description: 'How to cancel a project or recurring service with Marca Creatives, and what charges apply.',
    updated: UPDATED,
    blocks: [
      { p: 'Marca Creatives provides customised creative, branding, production and digital marketing services.' },
      {
        ul: [
          'All cancellation requests must be submitted in writing.',
          'If a project is cancelled after commencement, charges for completed work, allocated resources and non-recoverable expenses shall apply.',
          "Recurring services require 30 days' written notice for cancellation, unless otherwise specified in the service agreement.",
          'Cancellation or rescheduling of shoots may attract additional charges based on production expenses and bookings.',
          'Marca Creatives reserves the right to suspend or terminate services due to non-payment, breach of agreement or unlawful activities.',
          'Any eligible refund shall be processed in accordance with our Refund Policy and applicable law.',
        ],
      },
    ],
  },
];

export const legalPage = (slug: string) => LEGAL_PAGES.find((p) => p.slug === slug);
