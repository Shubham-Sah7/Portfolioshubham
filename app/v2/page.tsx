import type { Metadata } from "next"
import Image from "next/image"
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, buildPageMetadata } from "@/lib/seo"
import Loader from "../components/layout/Loader"
import WorkGallery from "../components/home/workGallery"
import MouseColorBloom from "../components/home/MouseColorBloom"
import ParallaxImagesV2 from "../components/home/ParallaxImagesV2"
import LightningStrikeV2 from "../components/home/LightningStrikeV2"
import EmailSection from "../components/home/EmailSection"
import VisualIdentityGallery from "../components/home/visualIdentityGallery"
import ProposalsGallery from "../components/home/proposalsGallery"
import PageBranches from "../components/home/PageBranches"
import LifeCarousel from "../components/home/LifeCarousel"
import FooterPlayground from "../components/home/FooterPlayground"

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  noIndex: true,
})

export default function HomeV2() {
  return (
    <div className="bg-white relative flex flex-col gap-20 md:gap-28 overflow-x-clip w-full">
      <Loader />
      <PageBranches />

      {/* ── Pillar decorations - fixed to viewport edges ─────── */}
      <div className="fixed top-0 h-screen hidden md:block group/left-pillar" style={{ zIndex: 0, left: '-70px' }}>
        <Image
          src="/images/HomeImages/piller-v.svg"
          alt=""
          width={120}
          height={800}
          className="h-screen w-auto object-contain object-top select-none transition-all duration-700 ease-out opacity-[0.18] scale-100 brightness-100 group-hover/left-pillar:opacity-[0.30] group-hover/left-pillar:scale-[1.04] group-hover/left-pillar:brightness-[1.2]"
        />
      </div>
      <div className="fixed top-0 h-screen hidden md:block group/right-pillar" style={{ zIndex: 0, right: '-40px' }}>
        <Image
          src="/images/HomeImages/piller-2-v.svg"
          alt=""
          width={120}
          height={800}
          className="h-screen w-auto object-contain object-top select-none transition-all duration-700 ease-out opacity-[0.18] scale-100 brightness-100 group-hover/right-pillar:opacity-[0.30] group-hover/right-pillar:scale-[1.04] group-hover/right-pillar:brightness-[1.2]"
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-10 flex flex-col gap-20 md:gap-28">

        {/* First fold - name + description, full viewport height */}
        <MouseColorBloom />
        <div 
          className="relative min-h-[calc(100vh-120px)] flex flex-col justify-center items-center text-center gap-6 overflow-visible md:overflow-visible" 
          style={{ zIndex: 2 }}
        >
          {/* Interactive Mouse Click & Move Lightning Strike */}
          <LightningStrikeV2 />

          {/* Interactive Parallax Deities with Fingertip Markers */}
          <ParallaxImagesV2 />

          {/* Original Text Layer (ZIndex raised to render in front of lightning) */}
          <div className="relative flex flex-col items-center gap-6 md:bg-white md:px-6 md:py-4" style={{ zIndex: 20 }}>
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={62}
              height={62}
              className="mb-6 md:mb-16"
              style={{ mixBlendMode: 'multiply', filter: 'invert(1)', transform: 'rotate(180deg)' }}
            />
            <h1 className="text-4xl md:text-5xl tracking-tight text-black">
              <span style={{ fontFamily: 'SatishCapsSans, sans-serif', fontSize: '1.5em' }}>S</span><span style={{ fontFamily: 'SatishSans, sans-serif', marginLeft: '4px' }}>hubham </span>
              <span style={{ fontFamily: 'SatishCapsSans, sans-serif', fontSize: '1.5em' }}>S</span><span style={{ fontFamily: 'SatishSans, sans-serif', marginLeft: '4px' }}>ah</span>
            </h1>
            <p
              className="text-sm md:text-base text-gray-400 leading-relaxed max-w-2xl flex flex-col items-center text-center gap-y-1 md:gap-y-0.5"
              style={{ fontFamily: 'geistPixel, sans-serif', fontWeight: '300' }}
            >
              <span className="block">Building Products for Global Companies & Startups</span>
              <span className="flex flex-wrap justify-center gap-x-1.5 mt-0.5 md:mt-0">
                <span className="whitespace-nowrap">25K+ on LinkedIn <span className="text-gray-300 ml-1.5">•</span></span>
                <span className="whitespace-nowrap">Founded a 2K+ Design Community <span className="text-gray-300 ml-1.5">•</span></span>
                <span className="whitespace-nowrap">IIT Patna MBA</span>
              </span>
            </p>

            {/* Mobile Email Section */}
            <div className="block md:hidden mt-8">
              <EmailSection />
            </div>
          </div>

          {/* Desktop Email Section */}
          <div className="hidden md:flex absolute bottom-20 left-0 right-0 justify-center items-center" style={{ zIndex: 20 }}>
            <EmailSection />
          </div>
        </div>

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

      {/* Footer Playground */}
      <FooterPlayground />
    </div>
  )
}
