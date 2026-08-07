import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import GroupUlepSection from './components/GroupUlepSection';
import CrediUlepSection from './components/CrediUlepSection';
import FundacionUlepSection from './components/FundacionUlepSection';
import WaitlistForm from './components/WaitlistForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [selectedLoanAmount, setSelectedLoanAmount] = useState<number>(3000000);

  const handleScrollToForm = (amountOverride?: number) => {
    if (amountOverride) {
      setSelectedLoanAmount(amountOverride);
    }
    const element = document.getElementById('solicitud');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#0ca609] selection:text-white scroll-smooth antialiased relative overflow-hidden">
      {/* Background Ambient Blurs for Canvas */}
      <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#0ca609]/10 rounded-full filter blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] left-[-150px] w-[500px] h-[500px] bg-emerald-400/15 rounded-full filter blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-100px] w-[500px] h-[500px] bg-[#0ca609]/10 rounded-full filter blur-[140px] pointer-events-none -z-10" />

      {/* Main Navbar */}
      <Navbar onJoinClick={() => handleScrollToForm()} />

      {/* Hero Section presenting the 3 Pillars */}
      <HeroSection onCtaClick={() => handleScrollToForm()} />

      {/* Pillar 1: GroupULEP (El Grupo Administrativo Central) */}
      <GroupUlepSection onCtaClick={() => handleScrollToForm()} />

      {/* Pillar 2: CrediULEP (Créditos Accesibles) */}
      <CrediUlepSection onCtaClick={(amt) => handleScrollToForm(amt)} />

      {/* Pillar 3: Fundación ULEP (Educación para el Trabajo) */}
      <FundacionUlepSection onCtaClick={() => handleScrollToForm()} />

      {/* Formulario Unificado para Créditos, Becas y Consultas */}
      <WaitlistForm initialLoanAmount={selectedLoanAmount} />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Footer */}
      <Footer />
    </div>
  );
}
