import { CareerSection } from "@/components/portfolio/career-section"
import { ContactComposerSection } from "@/components/portfolio/contact-composer-section"
import { FooterSection } from "@/components/portfolio/footer-section"
import { GitHubActivitySection } from "@/components/portfolio/github-activity-section"
import { IntroSection } from "@/components/portfolio/intro-section"
import { MoreAboutSection } from "@/components/portfolio/more-about-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { SandboxSection } from "@/components/portfolio/sandbox-section"
import { SiteHeader } from "@/components/portfolio/site-header"
import { StudioAgentBuilder } from "@/components/portfolio/studio-agent-builder"
import { TestimonialsSection } from "@/components/portfolio/testimonials-section"

export function StudioHome() {
  return (
    <div className="studio-root flex min-h-screen flex-col bg-background font-sans text-[15px] leading-[22px] text-foreground antialiased selection:bg-foreground selection:text-background">
      <SiteHeader />
      <div className="flex-1">
        <IntroSection />
        <ProjectsSection />
        <SandboxSection />
        <GitHubActivitySection />
        <MoreAboutSection />
        <CareerSection />
        <TestimonialsSection />
        <ContactComposerSection />
      </div>
      <FooterSection />
      <StudioAgentBuilder />
    </div>
  )
}
