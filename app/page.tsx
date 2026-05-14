import { HeroSection } from "@/components/sections/hero-section"
import { OperatingRhythm } from "@/components/sections/operating-rhythm"
import { ScenarioContrast } from "@/components/sections/scenario-contrast"
import { PlatformModules } from "@/components/sections/platform-modules"
import { MetricsSection } from "@/components/sections/metrics-section"
import { CraigSection } from "@/components/sections/craig-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CTASection } from "@/components/sections/cta-section"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <OperatingRhythm />
        <ScenarioContrast />
        <PlatformModules />
        <MetricsSection />
        <CraigSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
