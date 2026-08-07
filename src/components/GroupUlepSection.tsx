import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import executiveBoardroomMeeting from '../assets/images/executive_boardroom_meeting_1786060717497.jpg';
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-[#0ca609] text-xs font-bold tracking-wider uppercase shadow-sm">
            <Building2 className="w-4 h-4 text-[#0ca609]" />
            <span>Grupo Empresarial & Holding Administrativo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
            GroupULEP: <span className="bg-[#0ca609] text-white px-3 py-1 rounded-2xl inline-block shadow-lg">El Núcleo Administrativo</span>
          </h2>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Como casa matriz y grupo empresarial, <strong className="text-slate-900">GroupULEP</strong> administra, financia y coordina la ejecución estratégica de nuestras dos principales unidades de impacto: <strong className="text-slate-900">CrediULEP</strong> y la <strong className="text-slate-900">Fundación ULEP</strong>.
          </p>
        </motion.div>

        {/* Corporate Interactive Ecosystem Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 bg-white border border-slate-200 rounded-[36px] p-8 md:p-10 shadow-xl relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-[10px] font-extrabold text-[#0ca609] uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 inline-block">
                Estructura Orgánica Institucional
              </span>
              <h3 className="text-2xl font-black text-slate-900 font-display">
                Arquitectura del Grupo Empresarial
              </h3>
            </div>

            {/* Entity Switcher Tabs */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <button
                onClick={() => setActiveTab('holding')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'holding'
                    ? 'bg-[#0ca609] text-white shadow-md'
                    : 'text-slate-700 hover:text-[#0ca609]'
                }`}
              >
                GroupULEP (Matriz)
              </button>
              <button
                onClick={() => setActiveTab('credito')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'credito'
                    ? 'bg-[#0ca609] text-white shadow-md'
                    : 'text-slate-700 hover:text-[#0ca609]'
                }`}
              >
                CrediULEP (Fintech)
              </button>
              <button
                onClick={() => setActiveTab('fundacion')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'fundacion'
                    ? 'bg-[#0ca609] text-white shadow-md'
                    : 'text-slate-700 hover:text-[#0ca609]'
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
                  <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0ca609] text-white flex items-center justify-center font-bold shadow-md">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">1. Gobierno & Dirección</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Junta directiva centralizada que vela por la gobernanza, planificación fiscal y decisiones estratégicas corporativas.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0ca609] text-white flex items-center justify-center font-bold shadow-md">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">2. Soporte Financiero</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Inyección de capital, gestión de liquidez y auditoría interna para garantizar la solidez de CrediULEP y la Fundación.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0ca609] text-white flex items-center justify-center font-bold shadow-md">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900">3. Infraestructura Tech</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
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
                  <div className="bg-emerald-50/80 border border-emerald-200 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-[#0ca609] text-white px-2.5 py-1 rounded-full">Fintech</span>
                    <h4 className="text-lg font-bold text-slate-900">Pre-Aprobación Express</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Evaluación ágil de perfil en menos de 15 minutos sin consultar burocracias tradicionales.
                    </p>
                  </div>

                  <div className="bg-emerald-50/80 border border-emerald-200 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-[#0ca609] text-white px-2.5 py-1 rounded-full">Transparencia</span>
                    <h4 className="text-lg font-bold text-slate-900">Tasa Fija 1.5% Mes</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Cuotas fijas garantizadas sin cobros ocultos ni costos adicionales inesperados.
                    </p>
                  </div>

                  <div className="bg-emerald-50/80 border border-emerald-200 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-[#0ca609] text-white px-2.5 py-1 rounded-full">Pago Digital</span>
                    <h4 className="text-lg font-bold text-slate-900">PSE / Nequi / Daviplata</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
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
                  <div className="bg-amber-50/80 border border-amber-200 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-amber-500 text-white px-2.5 py-1 rounded-full">ETDH</span>
                    <h4 className="text-lg font-bold text-slate-900">Formación Práctica</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Cursos cortos y diplomados prácticos en áreas de alta demanda ocupacional en Colombia.
                    </p>
                  </div>

                  <div className="bg-amber-50/80 border border-amber-200 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-amber-500 text-white px-2.5 py-1 rounded-full">Sinergia</span>
                    <h4 className="text-lg font-bold text-slate-900">Becas & Becas-Crédito</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Estudia financiando la matrícula con tasa subsidiada directamente mediante CrediULEP.
                    </p>
                  </div>

                  <div className="bg-amber-50/80 border border-amber-200 p-6 rounded-3xl space-y-3">
                    <span className="text-[10px] font-extrabold uppercase bg-amber-500 text-white px-2.5 py-1 rounded-full">Impacto</span>
                    <h4 className="text-lg font-bold text-slate-900">Inserción Laboral Real</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Alianzas institucionales para conectar graduados directamente con vacantes del mercado.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Corporate Executive Leadership Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#0ca609] text-white p-6 md:p-8 rounded-[36px] shadow-xl"
        >
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-900 bg-amber-300 px-3 py-1 rounded-full border border-amber-200 inline-block">
              Liderazgo & Dirección Ejecutiva
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
              Gestión estratégica transparente y profesional
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-normal">
              Nuestro comité directivo en Colombia articula la planeación financiera, supervisión legal y gobernanza institucional, asegurando que cada operación de CrediULEP y Fundación ULEP responda a los más altos estándares empresariales.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-emerald-100">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-amber-300" />
                <span>Auditoría & Transparencia</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-amber-300" />
                <span>Supervisión Centralizada</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-emerald-400/50 shadow-lg group">
            <img
              src={executiveBoardroomMeeting}
              alt="Junta Directiva GroupULEP"
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
              <span className="text-[11px] font-semibold text-white/90 font-mono">
                Reunión de Estrategia Corporativa • Bogotá, Colombia
              </span>
            </div>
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
                className="bg-white border border-slate-200 hover:border-[#0ca609] p-8 rounded-[32px] transition-all shadow-md hover:shadow-xl flex items-start gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0ca609] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-900 font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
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
          className="mt-12 bg-gradient-to-r from-[#0ca609] to-[#087806] text-white rounded-[32px] p-8 md:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-900 bg-amber-300 px-3 py-1 rounded-full inline-block">
              Compromiso Corporativo
            </span>
            <h3 className="text-2xl font-black text-white font-display">
              Un único grupo, una visión integrada de progreso
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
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

