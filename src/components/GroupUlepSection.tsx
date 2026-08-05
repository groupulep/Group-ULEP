import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  Shield,
  Layers,
  Award,
  Users,
  ArrowRight,
  Network,
  CheckCircle,
  Briefcase,
  TrendingUp,
  Cpu
} from 'lucide-react';

interface GroupUlepSectionProps {
  onCtaClick: () => void;
}

export default function GroupUlepSection({ onCtaClick }: GroupUlepSectionProps) {
  const [activeTab, setActiveTab] = useState<'holding' | 'credito' | 'fundacion'>('holding');

  const pillars = [
    {
      icon: Layers,
      title: 'Dirección Administrativa Centralizada',
      description: 'GroupULEP consolida la planificación estratégica, supervisión financiera y gestión administrativa de todas las entidades operativas del grupo.',
    },
    {
      icon: Shield,
      title: 'Gobernanza y Cumplimiento Normativo',
      description: 'Velamos por la transparencia, auditoría rigurosa y estricto cumplimiento legal e institucional en Colombia.',
    },
    {
      icon: Users,
      title: 'Respaldo para CrediULEP y Fundación ULEP',
      description: 'Proporcionamos soporte corporativo, tecnológico y de talento humano para garantizar la sostenibilidad y el crecimiento de la Fintech y la Fundación.',
    },
    {
      icon: Award,
      title: 'Innovación Social y Económica',
      description: 'Promovemos modelos de inclusión financiera y educación técnica orientados al impacto comunitario directo.',
    },
  ];

  return (
    <section id="groupulep" className="py-20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-100 text-xs font-bold tracking-wider uppercase shadow-sm">
            <Building2 className="w-4 h-4 text-emerald-200" />
            <span>Grupo Empresarial & Holding Administrativo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            GroupULEP: <span className="bg-white text-[#0ca609] px-3 py-1 rounded-2xl inline-block">El Núcleo Administrativo</span>
          </h2>

          <p className="text-base md:text-lg text-emerald-100/90 leading-relaxed">
            Como casa matriz y grupo empresarial, <strong className="text-white">GroupULEP</strong> administra, financia y coordina la ejecución estratégica de nuestras dos principales unidades de impacto: <strong className="text-white">CrediULEP</strong> y la <strong className="text-white">Fundación ULEP</strong>.
          </p>
        </motion.div>

        {/* Corporate Interactive Ecosystem Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 bg-white/10 backdrop-blur-2xl border border-white/25 rounded-[36px] p-8 md:p-10 shadow-2xl relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-[10px] font-extrabold text-emerald-300 uppercase tracking-widest bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/30 inline-block">
                Estructura Orgánica Institucional
              </span>
              <h3 className="text-2xl font-black text-white font-display">
                Arquitectura del Grupo Empresarial
              </h3>
            </div>

            {/* Entity Switcher Tabs */}
            <div className="flex bg-black/20 p-1.5 rounded-2xl border border-white/15">
              <button
                onClick={() => setActiveTab('holding')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'holding'
                    ? 'bg-white text-[#0ca609] shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                GroupULEP (Matriz)
              </button>
              <button
                onClick={() => setActiveTab('credito')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'credito'
                    ? 'bg-white text-[#0ca609] shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                CrediULEP (Fintech)
              </button>
              <button
                onClick={() => setActiveTab('fundacion')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'fundacion'
                    ? 'bg-white text-[#0ca609] shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Fundación (Educación)
              </button>
            </div>
          </div>

          {/* Interactive Flow Diagram Nodes */}
          <div className="pt-8">
            <AnimatePresence mode="wait">
              {activeTab === 'holding' && (
                <motion.div
                  key="holding"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  <div className="bg-white/15 border border-white/30 p-6 rounded-3xl space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#0ca609] flex items-center justify-center font-bold shadow-md">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white">1. Gobierno & Dirección</h4>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Junta directiva centralizada que vela por la gobernanza, planificación fiscal y decisiones estratégicas corporativas.
                    </p>
                  </div>

                  <div className="bg-white/15 border border-white/30 p-6 rounded-3xl space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#0ca609] flex items-center justify-center font-bold shadow-md">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white">2. Soporte Financiero</h4>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Inyección de capital, gestión de liquidez y auditoría interna para garantizar la solidez de CrediULEP y la Fundación.
                    </p>
                  </div>

                  <div className="bg-white/15 border border-white/30 p-6 rounded-3xl space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#0ca609] flex items-center justify-center font-bold shadow-md">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white">3. Infraestructura Tech</h4>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Desarrollo y administración de servidores, plataformas transaccionales seguras y cumplimiento de seguridad bancaria SSL 256-bit.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'credito' && (
                <motion.div
                  key="credito"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  <div className="bg-emerald-500/20 border border-emerald-300/40 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-white text-[#0ca609] px-2.5 py-1 rounded-full">Fintech</span>
                    <h4 className="text-lg font-bold text-white">Pre-Aprobación Express</h4>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Evaluación ágil de perfil en menos de 15 minutos sin consultar burocracias tradicionales.
                    </p>
                  </div>

                  <div className="bg-emerald-500/20 border border-emerald-300/40 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-white text-[#0ca609] px-2.5 py-1 rounded-full">Transparencia</span>
                    <h4 className="text-lg font-bold text-white">Tasa Fija 1.5% Mes</h4>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Cuotas fijas garantizadas sin cobros ocultos ni costos adicionales inesperados.
                    </p>
                  </div>

                  <div className="bg-emerald-500/20 border border-emerald-300/40 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-white text-[#0ca609] px-2.5 py-1 rounded-full">Pago Digital</span>
                    <h4 className="text-lg font-bold text-white">PSE / Nequi / Daviplata</h4>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      Desembolso e integración multicanal directa con la red bancaria nacional de Colombia.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'fundacion' && (
                <motion.div
                  key="fundacion"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  <div className="bg-amber-500/20 border border-amber-300/40 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-amber-300 text-slate-950 px-2.5 py-1 rounded-full">ETDH</span>
                    <h4 className="text-lg font-bold text-white">Formación Práctica</h4>
                    <p className="text-xs text-amber-100/90 leading-relaxed">
                      Cursos cortos y diplomados prácticos en áreas de alta demanda ocupacional en Colombia.
                    </p>
                  </div>

                  <div className="bg-amber-500/20 border border-amber-300/40 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-amber-300 text-slate-950 px-2.5 py-1 rounded-full">Sinergia</span>
                    <h4 className="text-lg font-bold text-white">Becas & Becas-Crédito</h4>
                    <p className="text-xs text-amber-100/90 leading-relaxed">
                      Estudia financiando la matrícula con tasa subsidiada directamente mediante CrediULEP.
                    </p>
                  </div>

                  <div className="bg-amber-500/20 border border-amber-300/40 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-amber-300 text-slate-950 px-2.5 py-1 rounded-full">Impacto</span>
                    <h4 className="text-lg font-bold text-white">Inserción Laboral Real</h4>
                    <p className="text-xs text-amber-100/90 leading-relaxed">
                      Alianzas institucionales para conectar graduados directamente con vacantes del mercado.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 p-8 rounded-[32px] transition-all shadow-lg shadow-black/10 flex items-start gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white text-[#0ca609] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-white font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Banner with stats & administrative guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-white/10 backdrop-blur-2xl border border-white/25 rounded-[32px] p-8 md:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-[10px] font-black tracking-widest uppercase text-emerald-200 bg-white/15 px-3 py-1 rounded-full border border-white/20 inline-block">
              Compromiso Corporativo
            </span>
            <h3 className="text-2xl font-black text-white font-display">
              Un único grupo, una visión integrada de progreso
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              Garantizamos que cada peso invertido o desembolsado cuente con la supervisión de nuestra estructura de gobierno corporativo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCtaClick}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-[#0ca609] font-extrabold text-xs rounded-full shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 group"
            >
              <span>Contacto Administrativo GroupULEP</span>
              <ArrowRight className="w-4 h-4 text-[#0ca609] group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

