'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { ConsultationModal } from '@/components/ui/ConsultationModal';

import { Hero } from '@/components/sections/Hero';
import { IntroSection } from '@/components/sections/IntroSection';
import { SolutionsSection } from '@/components/sections/SolutionsSection';
import { SplitSection } from '@/components/sections/SplitSection';
import { SavingsSection } from '@/components/sections/SavingsSection';
import { SuryaGharSection } from '@/components/sections/SuryaGharSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { WhyTdsSection } from '@/components/sections/WhyTdsSection';
import { LeadershipSection } from '@/components/sections/LeadershipSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedCapacity, setSelectedCapacity] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (capacity?: string) => {
    setSelectedCapacity(capacity);
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#FAFBF9] text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950">
      {/* Sticky Header Navigation */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* 00: Hero Section with Milkinside Light Solar OS Console */}
      <Hero onOpenConsultation={handleOpenConsultation} />

      {/* 01: Introduction & Brand Profile */}
      <IntroSection onOpenConsultation={handleOpenConsultation} />

      {/* 02: 9 Image-Based Solutions Showcase (OS Hardware Grid) */}
      <SolutionsSection onOpenConsultation={handleOpenConsultation} />

      {/* 03: Split-Screen Residential vs. Commercial */}
      <SplitSection onOpenConsultation={handleOpenConsultation} />

      {/* 04: Solar Savings, Interactive Calculator & Verified Pricing Table */}
      <SavingsSection onOpenConsultation={handleOpenConsultation} />

      {/* 05: PM Surya Ghar Visual Flow (HOME → ROOFTOP → SOLAR → ENERGY → SAVINGS) */}
      <SuryaGharSection onOpenConsultation={handleOpenConsultation} />

      {/* 06: Interactive Process Timeline */}
      <ProcessSection />

      {/* 07: Filterable Field Deployments Gallery */}
      <ProjectsSection />

      {/* 08: Why Choose TDS */}
      <WhyTdsSection />

      {/* 09: Leadership & Directors */}
      <LeadershipSection />

      {/* 10: Verified Commissioning Logs / Testimonials */}
      <TestimonialsSection />

      {/* 11: Technical & Subsidy FAQ Accordion */}
      <FaqSection />

      {/* 12: Final High-Conversion CTA */}
      <FinalCtaSection onOpenConsultation={handleOpenConsultation} />

      {/* 13: Local Office & Contact Form */}
      <ContactSection />

      {/* Multi-Column Corporate Footer */}
      <Footer />

      {/* Desktop Floating WhatsApp Quick Action */}
      <WhatsAppFloat />

      {/* Mobile Bottom Sticky Bar (Call / WhatsApp / Quote) */}
      <MobileBottomBar onOpenConsultation={handleOpenConsultation} />

      {/* Quick Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
        defaultCapacity={selectedCapacity}
      />
    </main>
  );
}
