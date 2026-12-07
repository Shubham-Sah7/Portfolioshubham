import type { Metadata } from 'next';
import AbhiyantrikWebsite from '../../components/works-pages/abhiyantrikWebsite';
import { CaseStudyJsonLd } from '@/components/seo/structured-data';
import { buildPageMetadata } from '@/lib/seo';

const title = "Abhiyantrik Website Case Study | Shubham Sah";
const description =
  "Designing the corporate website, 3D product interactions, branding guidelines, and digital identity for Abhiyantrik, a technology and engineering firm.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/works/abhiyantrikWebsite",
  type: "article",
  keywords: [
    "Abhiyantrik Website Case Study",
    "Interactive 3D Web Design",
    "Engineering Brand Identity",
    "Shubham Sah",
  ],
  image: {
    url: "/images/HomeImages/Abhiyanyrik-tumbnail-home.png",
    width: 1200,
    height: 630,
    alt: "Abhiyantrik interactive engineering website design",
  },
});

export default function AbhiyantrikWebsitePage() {
  return (
    <>
      <CaseStudyJsonLd
        title="Abhiyantrik — Interactive Web & Brand Case Study"
        description={description}
        path="/works/abhiyantrikWebsite"
        imagePath="/images/HomeImages/Abhiyanyrik-tumbnail-home.png"
        category="Brand & Web Design"
      />
      <AbhiyantrikWebsite />
    </>
  );
}