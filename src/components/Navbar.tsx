import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
  activeSection?: string;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-md py-3.5'
          : 'bg-slate-50/80 backdrop-blur-md py-4 border-b border-slate-200/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div>
            <span className="font-display text-2xl font-black tracking-tight text-slate-900">
              Group<span className="text-[#0ca609]">ULEP</span>
            </span>
            <span className="block text-[9px] text-[#0ca609] font-bold tracking-widest uppercase">GRUPO EMPRESARIAL</span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7 bg-white border border-slate-200 shadow-sm px-6 py-2 rounded-full">
          <button
            onClick={() => scrollToSection('groupulep')}
            className="text-xs font-bold text-slate-700 hover:text-[#0ca609] transition-colors cursor-pointer"
          >
            GroupULEP
          </button>
          <a
            href="https://groupulep.github.io/crediulep/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-slate-700 hover:text-[#0ca609] transition-colors cursor-pointer"
          >
            CrediULEP
          </a>
          <a
            href="https://groupulep.github.io/fundacion-ulep/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-slate-700 hover:text-[#0ca609] transition-colors cursor-pointer"
          >
            Fundación ULEP
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-800 hover:bg-slate-100 transition-colors"
          aria-label="Abrir menú"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-2xl border-b border-slate-200 shadow-2xl px-6 py-6 flex flex-col gap-4 animate-in fade-in duration-200 text-slate-900">
          <button
            onClick={() => scrollToSection('groupulep')}
            className="text-left font-bold text-slate-800 py-1 hover:text-[#0ca609]"
          >
            GroupULEP (Grupo Administrativo)
          </button>
          <a
            href="https://groupulep.github.io/crediulep/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-left font-bold text-slate-800 py-1 hover:text-[#0ca609]"
          >
            CrediULEP (Créditos Accesibles)
          </a>
          <a
            href="https://groupulep.github.io/fundacion-ulep/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-left font-bold text-slate-800 py-1 hover:text-[#0ca609]"
          >
            Fundación ULEP (Educación)
          </a>
          <button
            onClick={() => scrollToSection('solicitud')}
            className="text-left font-bold text-slate-800 py-1 hover:text-[#0ca609]"
          >
            Solicitudes y Becas
          </button>
          <hr className="border-slate-100" />
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onJoinClick();
            }}
            className="w-full py-3 rounded-full bg-[#0ca609] text-white font-bold text-center shadow-lg shadow-[#0ca609]/20 flex items-center justify-center gap-2 text-xs hover:bg-[#0a8c07]"
          >
            Pre-Aprobación Express
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      )}
    </nav>
  );
}

