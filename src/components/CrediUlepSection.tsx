import React, { useState } from 'react';
import { motion } from 'motion/react';
import fintechCreditMobile from '../assets/images/fintech_credit_mobile_1786060728314.jpg';
import { CreditCard, Zap, Percent, Smartphone, ShieldCheck, Check, ArrowRight, Calculator, Scale, X } from 'lucide-react';

interface CrediUlepSectionProps {
  onCtaClick: (loanAmount?: number) => void;
}

export default function CrediUlepSection({ onCtaClick }: CrediUlepSectionProps) {
  const [simAmount, setSimAmount] = useState<number>(3000000);
  const [simDays, setSimDays] = useState<number>(30);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const calculateInterest = (principal: number, days: number) => {
    return principal * 0.015 * (days / 30);
  };

  const interest = calculateInterest(simAmount, simDays);
  const totalPayable = simAmount + interest;

  const features = [
    {
      icon: Zap,
      title: 'Aprobación Express en 15 Minutos',
      description: 'Sin filas, sin papeleo ni cobro por estudio de crédito. Evaluación 100% digital.',
    },
    {
      icon: Percent,
      title: 'Tasa Fija Garantizada (1.5% E.A)',
      description: 'Transparencia absoluta. Sin cambios inesperados en las cuotas ni letras pequeñas.',
    },
    {
      icon: Smartphone,
      title: 'Desembolso Inmediato en Colombia',
      description: 'Recibe el monto directamente en tu cuenta Bancaria (PSE), Nequi o Daviplata.',
    },
    {
      icon: ShieldCheck,
      title: 'Inclusivo y Accesible',
      description: 'Diseñado para estudiantes, trabajadores, independientes y la comunidad en general.',
    },
  ];

  return (
    <section id="crediulep" className="py-20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-[#0ca609] text-xs font-bold tracking-wider uppercase shadow-sm">
            <CreditCard className="w-4 h-4 text-[#0ca609]" />
            <span>Fintech de Crédito Accesible</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
            CrediULEP: <span className="bg-[#0ca609] text-white px-3 py-1 rounded-2xl inline-block shadow-lg">Créditos Accesibles para Todos</span>
          </h2>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Eliminamos las barreras del sistema financiero tradicional. Ofrecemos financiación justa, rápida y transparente para matriculas de estudio, proyectos personales y necesidades inmediatas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Features Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="bg-white border border-slate-200 p-6 rounded-[28px] hover:border-[#0ca609] transition-all space-y-3 shadow-md hover:shadow-lg"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#0ca609] text-white flex items-center justify-center shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 font-display">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Corporate Rate Comparison Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#0ca609] text-white border border-emerald-500 p-6 rounded-[28px] space-y-4 shadow-xl"
            >
              <div className="flex items-center gap-3 border-b border-white/20 pb-3">
                <Scale className="w-5 h-5 text-amber-300" />
                <h4 className="text-sm font-bold font-display uppercase tracking-wider text-white">
                  Comparativo Corporativo de Tasa de Interés
                </h4>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-white/15 border border-white/30 p-4 rounded-2xl space-y-1">
                  <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-widest block">CrediULEP</span>
                  <span className="text-2xl font-black text-white font-mono block">1.5% E.A</span>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-100 pt-1">
                    <Check className="w-3.5 h-3.5 text-amber-300" />
                    <span>Sin cobros ocultos ni seguros</span>
                  </div>
                </div>

                <div className="bg-black/20 border border-white/10 p-4 rounded-2xl space-y-1 opacity-90">
                  <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-widest block">Tarjetas / Banca Tradicional</span>
                  <span className="text-2xl font-black text-emerald-100 font-mono block">2.8%+ <span className="text-xs font-normal text-emerald-200">/ mes</span></span>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-200 pt-1">
                    <X className="w-3.5 h-3.5 text-rose-300" />
                    <span>Cuota de manejo y trámites</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Fintech Digital App Image Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-[28px] overflow-hidden border border-slate-200 shadow-xl group"
            >
              <img
                src={fintechCreditMobile}
                alt="Plataforma Digital CrediULEP"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 bg-emerald-500/30 px-2.5 py-0.5 rounded-full border border-emerald-300/40 w-fit mb-1">
                  Experiencia Digital
                </span>
                <h4 className="text-sm font-bold text-white">Solicitud y desembolso 100% en línea</h4>
                <p className="text-[11px] text-emerald-100/80">Recibe fondos directamente en tu cuenta PSE, Nequi o Daviplata.</p>
              </div>
            </motion.div>
          </div>

          {/* Interactive Calculator Widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white text-[#191919] p-8 rounded-[36px] shadow-2xl border border-white/80 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-10 h-10 rounded-2xl bg-[#e6f7e6] text-[#0ca609] flex items-center justify-center"
                >
                  <Calculator className="w-5 h-5" />
                </motion.div>
                <div>
                  <span className="text-[10px] font-bold text-[#0ca609] uppercase tracking-wider block">Simulador CrediULEP</span>
                  <h3 className="text-base font-extrabold text-[#191919] font-display">Calcula tu Crédito</h3>
                </div>
              </div>
              <motion.span
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-full shadow-sm"
              >
                Tasa 1.5% E.A
              </motion.span>
            </div>

            {/* Amount Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-600">Monto del Crédito</span>
                <motion.span
                  key={simAmount}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  className="text-[#0ca609] font-mono text-base bg-[#e6f7e6] px-3 py-1 rounded-xl shadow-inner"
                >
                  {formatCurrency(simAmount)}
                </motion.span>
              </div>
              <input
                type="range"
                min="100000"
                max="15000000"
                step="100000"
                value={simAmount}
                onChange={(e) => setSimAmount(Number(e.target.value))}
                className="w-full h-2 bg-[#e6f7e6] rounded-lg appearance-none cursor-pointer accent-[#0ca609]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>$100.000</span>
                <span>$7.500.000</span>
                <span>$15.000.000</span>
              </div>
            </div>

            {/* Term presets */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Plazo de Devolución</label>
              <div className="grid grid-cols-5 gap-1.5">
                {[5, 10, 15, 20, 30].map((d) => (
                  <motion.button
                    key={d}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSimDays(d)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-colors cursor-pointer text-center ${
                      simDays === d
                        ? 'bg-[#0ca609] border-[#0ca609] text-white shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0ca609]/40'
                    }`}
                  >
                    {d === 30 ? '1 Mes' : `${d}d`}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Calculation summary */}
            <motion.div
              layout
              className="bg-[#edf8ed] p-4 rounded-2xl border border-[#c3ecc2] space-y-2"
            >
              <div className="flex justify-between text-xs text-slate-600">
                <span>Monto Solicitado:</span>
                <span className="font-bold text-slate-900">{formatCurrency(simAmount)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>Interés Fijo (1.5% E.A):</span>
                <span className="font-bold text-[#0ca609]">{formatCurrency(interest)}</span>
              </div>
              <div className="pt-2 border-t border-[#0ca609]/15 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-900">Total Estimado a Pagar:</span>
                <motion.span
                  key={totalPayable}
                  initial={{ opacity: 0.7, y: -2 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-lg font-black text-[#0ca609] font-mono"
                >
                  {formatCurrency(totalPayable)}
                </motion.span>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCtaClick(simAmount)}
              className="w-full py-4 rounded-2xl bg-[#0ca609] hover:bg-[#0a8c07] text-white font-extrabold text-xs shadow-xl shadow-[#0ca609]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Solicitar Pre-Aprobación de {formatCurrency(simAmount)}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
