import type { Metadata } from 'next';
import { VitySwitcherView } from '@/components/portfolio-switcher/vity-switcher-view';

export const metadata: Metadata = {
  title: "Maximem Vity Case Study | Shubham Sah - Senior Product Designer",
  description: "A shared memory layer that brings your context across the AI tools you use. UX architecture, consent models, and application ecosystem design.",
};

export default function VityPage() {
  return <VitySwitcherView />;
}
