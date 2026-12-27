import React, { useCallback, useState } from 'react';
import { siteConfig, type MembershipPlan } from './config/siteConfig';
import {
  buildWhatsAppUrl,
  createMembershipMessage,
  createTrialMessage,
  type WhatsAppEnquiryPayload,
} from './utils/whatsapp';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStrip } from './components/BrandStrip';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { MembershipSection } from './components/MembershipSection';
import { GallerySection } from './components/GallerySection';
import { TrialSection } from './components/TrialSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DemoWhatsAppModal } from './components/DemoWhatsAppModal';

export const App: React.FC = () => {
  const [previewPayload, setPreviewPayload] = useState<WhatsAppEnquiryPayload | null>(null);

  const dispatchWhatsApp = useCallback(
    (params: { source: string; label: string; message: string }) => {
      const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, params.message);
      if (siteConfig.demoMode) {
        setPreviewPayload({
          source: params.source,
          label: params.label,
          message: params.message,
          phoneNumber: siteConfig.contact.whatsappNumber,
          url,
        });
        return;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    []
  );

  const handleSelectPlan = useCallback(
    (plan: MembershipPlan) => {
      dispatchWhatsApp({
        source: `membership-${plan.id}`,
        label: `${plan.name} Membership — ${plan.price}`,
        message: createMembershipMessage(plan.name, plan.price, plan.billingCycle),
      });
    },
    [dispatchWhatsApp]
  );

  const handleSubmitTrial = useCallback(
    (data: { name: string; goal: string; preferredTime: string }) => {
      dispatchWhatsApp({
        source: 'free-trial',
        label: 'Free Trial Booking',
        message: createTrialMessage(data),
      });
    },
    [dispatchWhatsApp]
  );

  const handleFloatingWhatsApp = useCallback(() => {
    dispatchWhatsApp({
      source: 'floating-whatsapp',
      label: 'General WhatsApp Enquiry',
      message: siteConfig.floatingWhatsAppMessage,
    });
  }, [dispatchWhatsApp]);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F5]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#CAFF33] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:text-[#090909]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main>
        <HeroSection />
        <BrandStrip />
        <AboutSection />
        <ProgramsSection />
        <MembershipSection onSelectPlan={handleSelectPlan} />
        <GallerySection />
        <TrialSection onSubmitTrial={handleSubmitTrial} />
      </main>

      <Footer />

      <FloatingWhatsApp onClick={handleFloatingWhatsApp} />

      <DemoWhatsAppModal
        payload={previewPayload}
        onClose={() => setPreviewPayload(null)}
      />
    </div>
  );
};

export default App;
