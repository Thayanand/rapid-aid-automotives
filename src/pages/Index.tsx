import HeroSection from "@/components/HeroSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import AlgorithmSection from "@/components/AlgorithmSection";
import HospitalMockup from "@/components/HospitalMockup";
import TimelineSection from "@/components/TimelineSection";
import SafetySection from "@/components/SafetySection";

const Index = () => (
  <main>
    <HeroSection />
    <ArchitectureSection />
    <AlgorithmSection />
    <HospitalMockup />
    <TimelineSection />
    <SafetySection />
    <footer className="py-12 px-6 border-t border-border text-center">
      <p className="text-sm text-muted-foreground font-mono">
        CRASHGUARDIAN™ Technical Specification v2.0 — Confidential
      </p>
      <p className="text-xs text-muted-foreground/50 mt-2">
        This document is intended for engineering teams. Not for public distribution.
      </p>
    </footer>
  </main>
);

export default Index;
