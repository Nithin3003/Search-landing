import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { FeatureGrid } from "@/components/feature-grid"
import { HowItWorks } from "@/components/how-it-works"
import { PricingSection } from "@/components/pricing-section"
import { WaitlistSection } from "@/components/waitlist-section"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="fixed inset-0 grid-background opacity-50 pointer-events-none" />

      {/* Gradient orbs */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full gradient-blur pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[400px] h-[400px] bg-chart-2/20 rounded-full gradient-blur pointer-events-none" />

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <ProblemSection />
        <FeatureGrid />
        <HowItWorks />
        <PricingSection />
        <WaitlistSection />
        <Footer />
      </div>
    </main>
  )
}
