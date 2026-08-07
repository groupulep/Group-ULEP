import React from 'react';
import { motion } from 'motion/react';
import foundationClassroomTraining from '../assets/images/foundation_classroom_training_1786060741638.jpg';
import { GraduationCap, BookOpen, Award, Briefcase, HeartHandshake, ArrowRight, CheckCircle2, UserCheck, Target } from 'lucide-react';

interface FundacionUlepSectionProps {
  onCtaClick: () => void;
}

export default function FundacionUlepSection({ onCtaClick }: FundacionUlepSectionProps) {
  const programs = [
    {
      title: 'Formación Técnica Laboral',
      category: 'Educación para el Trabajo',
      description: 'Programas estructurados en competencias técnicas requeridas por el sector productivo en Colombia.',
    },
    {
      title: 'Cursos Prácticos y Diplomados',
      category: 'Capacitación Continua',
      description: 'Cursos de corta y mediana duración orientados a actualizar habilidades digitales, operativas y administrativas.',
    },
    {
      title: 'Programa de Becas y Apoyo Educativo',
      category: 'Inclusión Social',
      description: 'Facilidades de becas parciales y Becas-Crédito en convenio directo con CrediULEP para eliminar barreras económicas.',
    },
    {
      title: 'Ruta de Empleabilidad e Inserción',
      category: 'Desarrollo Humano',
      description: 'Acompañamiento en elaboración de hoja de vida, talleres de entrevista laboral y vinculación con red de empresas aliadas.',
    },
  ];

  const steps = [
    { step: '01', title: 'Matrícula Accesible', desc: 'Inscripción directa con respaldo de CrediULEP' },
    { step: '02', title: 'Formación Práctica', desc: 'Clases orientadas 100% a competencias aplicadas' },
    { step: '03', title: 'Certificación Oficial', desc: 'Validación legal de competencias para el trabajo' },
    { step: '04', title: 'Inserción Laboral', desc: 'Conexión con la red de vacantes y empresas aliadas' },
  ];

  return (
    <section id="fundacion" className="py-20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold tracking-wider uppercase shadow-sm">
            <GraduationCap className="w-4 h-4 text-amber-700" />
            <span>Educación para el Trabajo y Desarrollo Humano</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-tight">
            Fundación ULEP: <span className="bg-[#0ca609] text-white px-3 py-1 rounded-2xl inline-block shadow-lg">Formación para el Empleo Real</span>
          </h2>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Nuestra fundación capacita a jóvenes y adultos en habilidades técnicas y laborales prácticas, abriendo puertas al mercado de trabajo e impulsando el desarrollo social en Colombia.
          </p>
        </motion.div>

        {/* Corporate Employability Roadmap Object */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 bg-white border border-slate-200 rounded-[32px] p-8 shadow-xl"
        >
          <div className="text-center max-w-xl mx-auto mb-8 space-y-1">
            <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Ruta Institucional
            </span>
            <h3 className="text-xl font-black text-slate-900 font-display">
              Proceso de Formación e Inserción Laboral
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((st, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-amber-50/80 border border-amber-200 p-5 rounded-2xl space-y-2 relative"
              >
                <span className="text-2xl font-black text-amber-600 font-mono block">{st.step}</span>
                <h4 className="text-base font-bold text-slate-900 font-display">{st.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Foundation Vocational Training Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-amber-500 text-white p-6 md:p-8 rounded-[36px] shadow-xl"
        >
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-amber-300/50 shadow-lg group">
            <img
              src={foundationClassroomTraining}
              alt="Aulas de Formación Fundación ULEP"
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
              <span className="text-[11px] font-semibold text-amber-200 font-mono">
                Aulas Prácticas de Habilidades Técnicas • Colombia
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-900 bg-amber-200 px-3 py-1 rounded-full border border-amber-100 inline-block">
              Aulas Prácticas & Becas Educativas
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
              Formación adaptada a las necesidades reales del mercado
            </h3>
            <p className="text-xs sm:text-sm text-amber-50 leading-relaxed font-normal">
              Preparamos a nuestros estudiantes mediante programas prácticos y convenios con CrediULEP para otorgar becas de estudio y facilidades de pago directo.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-amber-100">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-200" />
                <span>Certificación Técnica Oficial</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-200" />
                <span>Bolsa de Empleo e Inserción</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((prog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-slate-200 hover:border-amber-400 p-8 rounded-[32px] transition-all shadow-md hover:shadow-xl flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wider">
                    {prog.category}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#0ca609] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    {idx === 0 && <BookOpen className="w-5 h-5" />}
                    {idx === 1 && <Award className="w-5 h-5" />}
                    {idx === 2 && <HeartHandshake className="w-5 h-5" />}
                    {idx === 3 && <Briefcase className="w-5 h-5" />}
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 font-display">
                  {prog.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {prog.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-amber-700">
                <CheckCircle2 className="w-4 h-4 text-[#0ca609]" />
                <span>Certificación oficial y convenio con CrediULEP</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Educational Alliance Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-amber-500 to-[#0ca609] border border-amber-400 rounded-[32px] p-8 md:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-white"
        >
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <span className="text-[10px] font-black tracking-widest uppercase text-slate-900 bg-amber-300 px-3 py-1 rounded-full inline-block">
              Sinergia Educativa y Financiera
            </span>
            <h3 className="text-2xl font-black text-white font-display">
              ¿Quieres estudiar en la Fundación ULEP sin preocuparte por el pago?
            </h3>
            <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
              En alianza con <strong className="text-white">CrediULEP</strong>, ofrecemos planes de pago a cuotas con la tasa más baja y opciones de crédito diferido directamente durante tu formación.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCtaClick}
            className="w-full md:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-[#0ca609] font-extrabold text-xs rounded-full shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 group"
          >
            <span>Inscribirme o Consultar Becas</span>
            <ArrowRight className="w-4 h-4 text-[#0ca609] group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

