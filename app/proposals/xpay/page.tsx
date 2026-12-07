import type { Metadata } from 'next';
import XPayProposal from '../../components/proposals/xpay';
import ScrollToTop from '../../components/ui/ScrollToTop';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'xPay Product Proposal | Shubham Sah',
  description: 'A product problem found in xPay, and what I would ship to fix it.',
  path: '/proposals/xpay',
  noIndex: true,
});

export default function XPayProposalPage() {
  return (
    <div className="bg-white min-h-screen">
      <XPayProposal />
      <ScrollToTop />
    </div>
  );
}
