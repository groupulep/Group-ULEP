import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
    <motion.nav
      id="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-md py-3.5'
          : 'bg-slate-50/80 backdrop-blur-md py-4 border-b border-slate-200/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs p-1 flex items-center justify-center group-hover:border-[#0ca609]/40 transition-colors">
            <img src="/logo.svg" alt="(GRUPO ULEP)" className="w-full h-full object-contain group-hover:rotate-45 transition-transform duration-500" />
          </div>
          <div>
            <span className="font-display text-2xl font-black tracking-tight text-slate-900 leading-tight">
              Group<span className="text-[#0ca609]">ULEP</span>
            </span>
            <span className="block text-[9px] text-[#0ca609] font-bold tracking-widest uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0ca609] animate-pulse" />
              GRUPO EMPRESARIAL
            </span>
          </div>
        </motion.button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7 bg-white border border-slate-200 shadow-sm px-6 py-2 rounded-full">
          <motion.a
            whileHover={{ y: -1, color: '#7e22ce' }}
            href="https://groupulep.github.io/crediulep/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-purple-700 hover:text-purple-800 transition-colors cursor-pointer"
          >
            CrediULEP
          </motion.a>
          <motion.a
            whileHover={{ y: -1, color: '#1d4ed8' }}
            href="https://groupulep.github.io/fundacion-ulep/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer"
          >
            Fundación ULEP
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Abrir menú"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white/98 backdrop-blur-2xl border-b border-slate-200 shadow-2xl px-6 py-6 flex flex-col gap-4 text-slate-900"
          >
            <motion.button
              whileTap={{ x: 4 }}
              onClick={() => scrollToSection('groupulep')}
              className="text-left font-bold text-slate-800 py-1 hover:text-[#0ca609] transition-colors"
            >
              GroupULEP (Grupo Administrativo)
            </motion.button>
            <motion.a
              whileTap={{ x: 4 }}
              href="https://groupulep.github.io/crediulep/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-bold text-purple-700 py-1 hover:text-purple-900 transition-colors"
            >
              CrediULEP (Créditos Accesibles)
            </motion.a>
            <motion.a
              whileTap={{ x: 4 }}
              href="https://groupulep.github.io/fundacion-ulep/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-left font-bold text-blue-700 py-1 hover:text-blue-900 transition-colors"
            >
              Fundación ULEP (Educación)
            </motion.a>
            <motion.button
              whileTap={{ x: 4 }}
              onClick={() => scrollToSection('solicitud')}
              className="text-left font-bold text-slate-800 py-1 hover:text-[#0ca609] transition-colors"
            >
              Solicitudes y Becas
            </motion.button>
            <hr className="border-slate-100" />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setIsMobileMenuOpen(false);
                onJoinClick();
              }}
              className="w-full py-3 rounded-full bg-[#0ca609] text-white font-bold text-center shadow-lg shadow-[#0ca609]/20 flex items-center justify-center gap-2 text-xs hover:bg-[#0a8c07] cursor-pointer"
            >
              Pre-Aprobación Express
              <ArrowRight className="w-4 h-4 text-white" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

