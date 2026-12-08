import type { Metadata } from "next"
import { cookies } from "next/headers"
import Image from "next/image"
import { JsonLdScript } from "@/components/seo/structured-data"
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_URL,
  buildPageMetadata,
} from "@/lib/seo"
import Loader from "./components/layout/Loader"
import WorkGallery from "./components/home/workGallery"
import EmailSection from "./components/home/EmailSection"
import EmailCopy from "./components/home/EmailCopy"
// import UnpluggedGallery from "./components/home/unpluggedGallery"
import VisualIdentityGallery from "./components/home/visualIdentityGallery"
import ProposalsGallery from "./components/home/proposalsGallery"
import PageBranches from "./components/home/PageBranches"
import LifeCarousel from "./components/home/LifeCarousel"
import FooterPlayground from "./components/home/FooterPlayground"
import Testimonials from "./components/home/testimonials"
import HeroLetsConnect from "./components/home/HeroLetsConnect"
import HomeScrollTrigger from "./components/home/HomeScrollTrigger"
import HeroCurtainIntro from "./components/home/HeroCurtainIntro"
import { HomeSwitcherView } from "@/components/portfolio-switcher/home-switcher-view"

interface HomeProps {
  searchParams: Promise<{ scroll?: string; edition?: string; portfolio?: string }>
}

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
})

const Plus = (_props?: any) => null

export default async function Home({ searchParams }: HomeProps) {
  const resolvedParams = await searchParams
  const cookieStore = await cookies()
  const scroll = resolvedParams?.scroll
  const cookieEdition = cookieStore.get("shubham-portfolio-edition")?.value
  const initialQueryEdition =
    resolvedParams?.edition || resolvedParams?.portfolio || cookieEdition

  const classicHome = (
    <div className="bg-[#FEFBF4] relative flex flex-col gap-20 md:gap-28 w-full">
      <HomeScrollTrigger target={scroll} />
      <Loader />
      <PageBranches />

      {/* ── Hero Fold with Creation of Adam Theatre Curtain Reveal ── */}
      <HeroCurtainIntro />

      <div className="max-w-5xl mx-auto px-6 md:px-10 flex flex-col gap-20 md:gap-28">

        {/* Work section */}
        <div data-section="work">
          <WorkGallery />
        </div>

        {/* Visual Identity section */}
        <div data-section="visual-identity">
          <VisualIdentityGallery />
        </div>

        {/* Design Proposals section */}
        <div data-section="proposals">
          <ProposalsGallery />
        </div>

      </div>

      {/* Life Carousel */}
      <div data-section="life">
        <LifeCarousel />
      </div>

      {/* Testimonials */}
      <div data-section="testimonials">
        <Testimonials />
      </div>

      {/* Footer Playground — full-bleed, outside max-w container */}
      <div data-section="playground">
        <FooterPlayground />
      </div>

    </div>
  )

  return (
    <>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#profile`,
          url: SITE_URL,
          name: DEFAULT_TITLE,
          description: DEFAULT_DESCRIPTION,
          mainEntity: { "@id": `${SITE_URL}/#person` },
          hasPart: [
            {
              "@type": "CreativeWork",
              name: "Maximem Vity Case Study",
              url: `${SITE_URL}/works/vity`,
            },
            {
              "@type": "CreativeWork",
              name: "Zumlo Case Study",
              url: `${SITE_URL}/works/zumlo`,
            },
            {
              "@type": "CreativeWork",
              name: "Blume Health Case Study",
              url: `${SITE_URL}/works/blumeHealth`,
            },
            {
              "@type": "CreativeWork",
              name: "Skill Radius Case Study",
              url: `${SITE_URL}/works/skillRadius`,
            },
            {
              "@type": "CreativeWork",
              name: "SkinSage Case Study",
              url: `${SITE_URL}/works/skinSage`,
            },
            {
              "@type": "CreativeWork",
              name: "Smart Nation Case Study",
              url: `${SITE_URL}/works/smartNation`,
            },
            {
              "@type": "CreativeWork",
              name: "Abhiyantrik Website Case Study",
              url: `${SITE_URL}/works/abhiyantrikWebsite`,
            },
          ],
        }}
      />
      <HomeSwitcherView
        classicHome={classicHome}
        initialQueryEdition={initialQueryEdition}
      />
    </>
  )
}
