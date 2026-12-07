import type { Metadata } from 'next';
import CornerTable from '../../components/unplugged-pages/corner-table';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: "Handmade Corner Table | Unplugged | Shubham Sah",
  description:
    "Building a custom wooden corner table from scratch: a hands-on experiment in woodworking, cutting, painting, and finishing.",
  path: "/unplugged/table",
  type: "article",
});

export default function CornerTablePage() {
  return <CornerTable />;
}