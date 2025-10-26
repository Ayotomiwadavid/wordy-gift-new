"use client"
import HeroSection from "@/components/sections/hero-section"
import AboutSection from "@/components/sections/about-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import CTAFooterSection from "@/components/sections/cta-footer-section"
import Footer from "@/components/sections/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white">
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTAFooterSection />
      <Footer />
    </main>
  )
}
