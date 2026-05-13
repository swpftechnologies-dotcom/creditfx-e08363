"use client"

import { Navigation } from "@/components/navigation"
import { AnimatedBackground } from "@/components/animated-background"
import { CursorGlow } from "@/components/cursor-glow"
import { LoadingScreen } from "@/components/loading-screen"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ServicesSection } from "@/components/sections/services-section"
import { SmartAgricultureSection } from "@/components/sections/smart-agriculture-section"
import { EcosystemSection } from "@/components/sections/ecosystem-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { TalentHubSection } from "@/components/sections/talent-hub-section"
import { LeadershipSection } from "@/components/sections/leadership-section"
import { CommunicationsHubSection } from "@/components/sections/communications-hub-section"
import { ImpactMetricsSection } from "@/components/sections/impact-metrics-section"
import { WhyAMGTSection } from "@/components/sections/why-amgt-section"
import { GlobalNetworkSection } from "@/components/sections/global-network-section"
import { TimelineSection } from "@/components/sections/timeline-section"
import { AIAssistantSection } from "@/components/sections/ai-assistant-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <AnimatedBackground />
      <Navigation />
      
      <main className="relative z-10">
        {/* Hero */}
        <HeroSection />
        
        {/* About AMGT */}
        <AboutSection />
        
        {/* Services */}
        <ServicesSection />
        
        {/* Smart Agriculture - NEW */}
        <SmartAgricultureSection />
        
        {/* Ecosystem */}
        <EcosystemSection />
        
        {/* Featured Projects */}
        <ProjectsSection />
        
        {/* Talent Hub - NEW */}
        <TalentHubSection />
        
        {/* Leadership - NEW */}
        <LeadershipSection />
        
        {/* AMGT Communications Hub - NEW */}
        <CommunicationsHubSection />
        
        {/* Impact Metrics - NEW */}
        <ImpactMetricsSection />
        
        {/* Why AMGT */}
        <WhyAMGTSection />
        
        {/* Global Network */}
        <GlobalNetworkSection />
        
        {/* Timeline/Roadmap */}
        <TimelineSection />
        
        {/* AI Assistant */}
        <AIAssistantSection />
        
        {/* Contact */}
        <ContactSection />
      </main>
      
      <Footer />
    </>
  )
}
