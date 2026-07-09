"use client";

import { useState } from "react";
import { CallModalProvider } from "@/context/CallModalContext";
import CallModal from "@/components/CallModal";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import IroncladAdvantage from "@/components/IroncladAdvantage";
import ResultsBand from "@/components/ResultsBand";
import BeforeAfter from "@/components/BeforeAfter";
import Testimonials from "@/components/Testimonials";
import MidPageCTA from "@/components/MidPageCTA";
import FAQ from "@/components/FAQ";
import ServiceArea from "@/components/ServiceArea";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import MobileNav from "@/components/MobileNav";
import BackToTop from "@/components/BackToTop";
import ScrollReveal from "@/components/ScrollReveal";

export default function Page() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <CallModalProvider>
      {/* Skip link — visible only on keyboard focus, lands at #main-content */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="flex flex-col min-h-screen" style={{ background: "var(--color-bg)" }}>
        <Header
          onMenuClick={() => setMobileNavOpen(true)}
          isMobileNavOpen={mobileNavOpen}
        />
        <main id="main-content">
          <Hero />
          <TrustBar />
          <Services />
          <IroncladAdvantage />
          <ResultsBand />
          <BeforeAfter />
          <Testimonials />
          <MidPageCTA />
          <FAQ />
          <ServiceArea />
          <FinalCTA />
        </main>
        <Footer />
      </div>

      {/* Single modal instance — shared by all CTAs via context */}
      <CallModal />

      {/* Fixed/portal elements — outside document flow */}
      <StickyMobileCTA />
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <BackToTop />

      {/* Wires IntersectionObserver to all [data-reveal] elements */}
      <ScrollReveal />
    </CallModalProvider>
  );
}
