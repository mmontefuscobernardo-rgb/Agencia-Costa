/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CertificateSection } from './components/CertificateSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CurriculumSection } from './components/CurriculumSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OfferSection } from './components/OfferSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <CertificationsSection />
        <CurriculumSection />
        <CertificateSection />
        <OfferSection />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppWidget
        isOpen={whatsAppOpen}
        onToggle={() => setWhatsAppOpen((prev) => !prev)}
        onClose={() => setWhatsAppOpen(false)}
      />
    </div>
  );
}
