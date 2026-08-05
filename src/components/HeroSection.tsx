import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  CreditCard,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  Lock,
  Activity
} from 'lucide-react';

interface HeroSectionProps {
  onCtaClick: () => void;
}

export default function HeroSection({ onCtaClick }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-transparent text-white">
      {/* Animated background glowing spheres */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-[550px] h-[550px] rounded-full bg-emerald-400/20 blur-3xl -z-10 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-emerald-300/15 blur-3xl -z-10 pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 text-center space-y-10">
        
        {/* Top Floating Badge & Live Status */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white text-xs font-bold tracking-wider uppercase shadow-lg"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Ecosistema Empresarial ULEP</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping hidden sm:inline-block" />
          <div className="hidden sm:flex items-center gap-1.5 text-emerald-300 text-[11px] font-mono normal-case">
            <Activity className="w-3.5 h-3.5" />
            <span>Sistemas Operativos 24/7</span>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tight text-white leading-[1.1]"
        >
          Impulsamos tu progreso con{' '}
          <motion.span
            whileHover={{ scale: 1.03 }}
            className="bg-white text-[#0ca609] px-4 py-1 rounded-2xl font-black inline-block shadow-xl transition-all cursor-pointer"
          >
            GroupULEP
          </motion.span>
        </motion.h1>

        {/* Subtitle describing the 3 core parts */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-emerald-100 max-w-3xl mx-auto leading-relaxed"
        >
          Un ecosistema integral respaldado por la sólida gestión de <strong className="text-white font-bold">GroupULEP</strong>, con créditos flexibles al <strong className="text-emerald-300 font-extrabold">1.5% mensual</strong> a través de <strong className="text-white font-bold">CrediULEP</strong> y formación para el empleo directo mediante la <strong className="text-white font-bold">Fundación ULEP</strong>.
        </motion.p>

        {/* Corporate Metrics Live Dashboard Ticker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-3xl shadow-2xl"
        >
          <div className="p-3 text-center border-r border-white/10 last:border-r-0">
            <div className="flex items-center justify-center gap-1 text-emerald-300 font-black text-xl md:text-2xl font-mono">
              <TrendingUp className="w-4 h-4" />
              <span>+$15M</span>
            </div>
            <span className="text-[10px] text-emerald-100/80 font-semibold uppercase tracking-wider block">Cupo de Crédito</span>
          </div>

          <div className="p-3 text-center border-r border-white/10 last:border-r-0">
            <div className="flex items-center justify-center gap-1 text-white font-black text-xl md:text-2xl font-mono">
              <span className="text-emerald-300">1.5%</span>
            </div>
            <span className="text-[10px] text-emerald-100/80 font-semibold uppercase tracking-wider block">Tasa Fija Mensual</span>
          </div>

          <div className="p-3 text-center border-r border-white/10 last:border-r-0">
            <div className="flex items-center justify-center gap-1 text-amber-300 font-black text-xl md:text-2xl font-mono">
              <Clock className="w-4 h-4" />
              <span>15 Min</span>
            </div>
            <span className="text-[10px] text-emerald-100/80 font-semibold uppercase tracking-wider block">Pre-Aprobación Express</span>
          </div>

          <div className="p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-emerald-300 font-black text-xl md:text-2xl font-mono">
              <Lock className="w-4 h-4" />
              <span>256-Bit</span>
            </div>
            <span className="text-[10px] text-emerald-100/80 font-semibold uppercase tracking-wider block">Seguridad Bancaria</span>
          </div>
        </motion.div>

        {/* 3 Interactive Pillar Cards in Hero */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-left max-w-5xl mx-auto">
          {/* Card 1: GroupULEP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => scrollToSection('groupulep')}
            className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/50 p-6 rounded-[28px] transition-all shadow-xl shadow-black/15 cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white text-[#0ca609] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <Building2 className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold text-emerald-100 bg-white/15 px-3 py-1 rounded-full border border-white/20 uppercase tracking-wider">
                  Holding Central
                </span>
              </div>
              <h3 className="text-xl font-black text-white font-display">
                GroupULEP
              </h3>
              <p className="text-xs text-emerald-100/90 leading-relaxed font-normal">
                Grupo administrativo general que dirige, coordina y respalda estratégicamente el ecosistema institucional y financiero.
              </p>
            </div>
            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-emerald-200 group-hover:text-white transition-colors">
              <span>Conocer el Grupo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 2: CrediULEP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => scrollToSection('crediulep')}
            className="bg-white/15 backdrop-blur-xl border border-white/40 hover:border-white/70 p-6 rounded-[28px] transition-all shadow-xl shadow-black/15 cursor-pointer group flex flex-col justify-between space-y-4 relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-28 h-28 bg-emerald-400/30 rounded-full filter blur-xl pointer-events-none" />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white text-[#0ca609] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <CreditCard className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold text-emerald-950 bg-emerald-300 px-3 py-1 rounded-full border border-emerald-200 uppercase tracking-wider shadow-sm">
                  Tasa 1.5% Mes
                </span>
              </div>
              <h3 className="text-xl font-black text-white font-display">
                CrediULEP
              </h3>
              <p className="text-xs text-emerald-100/90 leading-relaxed font-normal">
                Líneas de crédito incluyentes de hasta $15M con tasa fija del 1.5% mes, pre-aprobación express y desembolso digital por PSE, Nequi o Daviplata.
              </p>
            </div>
            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-emerald-200 group-hover:text-white transition-colors">
              <span>Simular Crédito</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Card 3: Fundación ULEP */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => scrollToSection('fundacion')}
            className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/50 p-6 rounded-[28px] transition-all shadow-xl shadow-black/15 cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white text-[#0ca609] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30 uppercase tracking-wider">
                  Educación Laboral
                </span>
              </div>
              <h3 className="text-xl font-black text-white font-display">
                Fundación ULEP
              </h3>
              <p className="text-xs text-emerald-100/90 leading-relaxed font-normal">
                Educación para el trabajo y desarrollo humano, formación técnica práctica, becas educativas e inserción laboral efectiva.
              </p>
            </div>
            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-amber-200 group-hover:text-white transition-colors">
              <span>Ver Programas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCtaClick}
            className="w-full sm:w-auto px-10 py-4.5 rounded-full bg-white hover:bg-slate-100 text-[#0ca609] font-extrabold text-base shadow-xl shadow-black/25 transition-all text-center cursor-pointer flex items-center justify-center gap-2.5 group"
          >
            <span>Solicitar Crédito o Información</span>
            <ArrowRight className="w-5 h-5 text-[#0ca609] group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollToSection('fundacion')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Conocer Cursos de la Fundación</span>
          </motion.button>
        </motion.div>

        {/* Corporate Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-8 text-xs text-emerald-100 font-semibold"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>Grupo Empresarial Registrado Colombia</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Educación de Calidad para el Trabajo</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-300" />
            <span>Fintech de Crédito Accesible</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



