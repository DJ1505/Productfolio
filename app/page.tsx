import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CaseStudiesIntro } from "@/components/case-studies-intro"
import { SkillsSection } from "@/components/skills-section"
import { ExperienceSection } from "@/components/experience-section"
import { CaseStudiesGrid } from "@/components/case-studies-grid"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <CaseStudiesIntro />
        <SkillsSection />
        <ExperienceSection />
        <CaseStudiesGrid />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  )
}
