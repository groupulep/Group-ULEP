import React, { useState } from 'react';
import { Mail, User, Sparkles, QrCode, ArrowRight, ArrowLeft, Phone, Zap, CreditCard, GraduationCap, Building2 } from 'lucide-react';

interface WaitlistFormProps {
  initialLoanAmount: number;
}

type EntityType = 'crediulep' | 'fundacion' | 'groupulep';

export default function WaitlistForm({ initialLoanAmount }: WaitlistFormProps) {
  const [activeEntity, setActiveEntity] = useState<EntityType>('crediulep');
  const [step, setStep] = useState(1);

  // CrediULEP State
  const [loanAmount, setLoanAmount] = useState<number>(initialLoanAmount || 1500000);
  const [loanTermDays, setLoanTermDays] = useState<number>(30);

  // Fundación State
  const [programChoice, setProgramChoice] = useState('Técnico Laboral');

  // Contact Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [folioNumber, setFolioNumber] = useState(8492);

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

  const totalInterest = calculateInterest(loanAmount, loanTermDays);
  const totalToPay = loanAmount + totalInterest;

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      const generatedFolio = Math.floor(1000 + Math.random() * 8999);
      setFolioNumber(generatedFolio);
      setStep(3);

      const waNumber = '573169008561';
      let waMessage = '';

      if (activeEntity === 'crediulep') {
        waMessage = `Hola CrediULEP, mi nombre es ${name || 'Solicitante'}. Quisiera solicitar información sobre la pre-aprobación de mi crédito por ${formatCurrency(loanAmount)}.`;
      } else if (activeEntity === 'fundacion') {
        waMessage = `Hola Fundación ULEP, mi nombre es ${name || 'Interesado'}. Quisiera solicitar información e inscripción sobre el programa de ${programChoice} y becas.`;
      } else {
        waMessage = `Hola GroupULEP, mi nombre es ${name || 'Contacto'}. Quisiera realizar una consulta corporativa o administrativa.`;
      }

      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <section id="solicitud" className="py-20 bg-transparent relative scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white border border-white/80 shadow-2xl shadow-black/30 rounded-[36px] overflow-hidden text-[#191919]">
          
          {/* Top Selector Header: Choose Entity */}
          <div className="bg-[#065405] p-4 sm:p-6 text-white text-center space-y-4">
            <span className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/15 inline-block">
              Centro de Atención Unificado ULEP
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-display">¿En qué podemos ayudarte hoy?</h3>

            {/* Entity Switcher Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto pt-2">
              <button
                type="button"
                onClick={() => {
                  setActiveEntity('crediulep');
                  setStep(1);
                }}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeEntity === 'crediulep'
                    ? 'bg-emerald-400 border-emerald-300 text-slate-950 shadow-md'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>CrediULEP (Créditos)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveEntity('fundacion');
                  setStep(1);
                }}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeEntity === 'fundacion'
                    ? 'bg-amber-400 border-amber-300 text-slate-950 shadow-md'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Fundación ULEP (Cursos)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveEntity('groupulep');
                  setStep(1);
                }}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeEntity === 'groupulep'
                    ? 'bg-teal-300 border-teal-200 text-slate-950 shadow-md'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>GroupULEP (Administración)</span>
              </button>
            </div>
          </div>

          {/* Form Content Body */}
          <div className="p-8 sm:p-12 space-y-8">
            
            {/* STEP 1: CONFIGURATION DEPENDING ON ENTITY */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* 1A: CREDULEP LOAN CONFIG */}
                {activeEntity === 'crediulep' && (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block">
                        Solicitud de Crédito Express — CrediULEP
                      </span>
                      <h4 className="text-2xl font-extrabold text-[#191919] font-display">Calcula tu crédito con tasa fija 1.5% E.A</h4>
                    </div>

                    <div className="space-y-4">
                      {/* Amount presets */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[100000, 500000, 1500000, 3000000, 5000000, 10000000, 15000000].map((amt) => (
                          <button
                            type="button"
                            key={amt}
                            onClick={() => setLoanAmount(amt)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              loanAmount === amt
                                ? 'bg-[#0ca609] border-[#0ca609] text-white shadow-sm'
                                : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-[#0ca609]/40'
                            }`}
                          >
                            {formatCurrency(amt)}
                          </button>
                        ))}
                      </div>

                      {/* Slider */}
                      <div className="space-y-2 pt-2">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span>Monto Requerido</span>
                          <span className="text-[#0ca609] font-mono text-sm bg-[#e6f7e6] px-3 py-0.5 rounded-xl">
                            {formatCurrency(loanAmount)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="100000"
                          max="15000000"
                          step="100000"
                          value={loanAmount}
                          onChange={(e) => setLoanAmount(Number(e.target.value))}
                          className="w-full h-2 bg-[#e6f7e6] rounded-lg appearance-none cursor-pointer accent-[#0ca609]"
                        />
                      </div>

                      {/* Term selector */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Plazo de Pago</label>
                        <div className="grid grid-cols-5 gap-2">
                          {[5, 10, 15, 20, 30].map((d) => (
                            <button
                              type="button"
                              key={d}
                              onClick={() => setLoanTermDays(d)}
                              className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                                loanTermDays === d
                                  ? 'bg-[#0ca609] border-[#0ca609] text-white'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-[#0ca609]/30'
                              }`}
                            >
                              {d === 30 ? '1 Mes' : `${d} Días`}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Estimate Box */}
                      <div className="bg-[#edf8ed] p-4 rounded-2xl border border-[#c3ecc2] flex justify-between items-center gap-4">
                        <div>
                          <span className="text-[10px] text-[#0ca609] font-bold uppercase tracking-wider block">
                            Total Estimado a Pagar (Interés 1.5% E.A)
                          </span>
                          <span className="text-lg font-black text-[#191919] font-mono block">
                            {formatCurrency(totalToPay)}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-[#0ca609] bg-white border border-[#0ca609]/20 px-3 py-1.5 rounded-xl shadow-sm">
                          Respuesta Express
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 1B: FUNDACION ULEP PROGRAM CONFIG */}
                {activeEntity === 'fundacion' && (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full inline-block">
                        Fundación ULEP — Educación para el Trabajo
                      </span>
                      <h4 className="text-2xl font-extrabold text-[#191919] font-display">Selecciona tu programa de formación</h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        'Técnico Laboral',
                        'Diplomado de Actualización',
                        'Cursos de Capacitación Corta',
                        'Programa de Becas Educativas',
                      ].map((prog) => (
                        <button
                          type="button"
                          key={prog}
                          onClick={() => setProgramChoice(prog)}
                          className={`p-4 rounded-2xl border text-left space-y-1 transition-all cursor-pointer ${
                            programChoice === prog
                              ? 'border-amber-500 bg-amber-50 shadow-sm'
                              : 'border-slate-200 bg-white hover:border-amber-400/50'
                          }`}
                        >
                          <span className="text-xs font-bold text-[#191919] block">{prog}</span>
                          <span className="text-[10px] text-slate-500 block">Capacitación práctica orientada al trabajo</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 1C: GROUP ULEP HOLDING CONFIG */}
                {activeEntity === 'groupulep' && (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block">
                        GroupULEP — Grupo Empresarial & Administrativo
                      </span>
                      <h4 className="text-2xl font-extrabold text-[#191919] font-display">Contacto Institucional y Corporativo</h4>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Atención para convenios interinstitucionales, proveedores, auditorías y gobernanza del grupo.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: USER CONTACT INFO */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-1">
                  <h4 className="text-2xl font-extrabold text-[#191919] font-display">Tus Datos de Contacto</h4>
                  <p className="text-xs text-slate-600">
                    Ingresa tus datos para conectarte directamente con nuestro equipo de atención por WhatsApp.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Nombre Completo</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-[#0ca609]" />
                      <input
                        type="text"
                        placeholder="Ej. María Fernanda López"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0ca609]/20 focus:border-[#0ca609]"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Teléfono / WhatsApp</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-[#0ca609]" />
                      <input
                        type="tel"
                        placeholder="Ej. +57 300 123 4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0ca609]/20 focus:border-[#0ca609]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Correo Electrónico (Opcional)</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#0ca609]" />
                      <input
                        type="email"
                        placeholder="Ej. usuario@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0ca609]/20 focus:border-[#0ca609]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: TICKET / SUMMARY */}
            {step === 3 && (
              <div className="text-center space-y-8 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-3xl bg-[#e6f7e6] text-[#0ca609] flex items-center justify-center mx-auto shadow-md">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-black text-[#191919] font-display">¡Solicitud Registrada!</h4>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                    Gracias, <strong className="text-[#191919]">{name || 'Usuario'}</strong>. Se ha generado tu número de seguimiento oficial.
                  </p>
                </div>

                {/* Digital Ticket */}
                <div className="max-w-sm mx-auto bg-gradient-to-br from-[#043303] via-[#065405] to-[#0ca609] text-white rounded-3xl p-6 relative shadow-2xl overflow-hidden border border-[#0ca609]/40 text-left space-y-4">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-emerald-200 block font-semibold">
                        {activeEntity === 'crediulep' && 'CrediULEP Fintech'}
                        {activeEntity === 'fundacion' && 'Fundación ULEP'}
                        {activeEntity === 'groupulep' && 'GroupULEP Central'}
                      </span>
                      <span className="font-extrabold text-sm text-white">Comprobante Digital</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-emerald-200 block">Folio</span>
                      <span className="font-mono font-bold text-sm text-emerald-300">#CO-{folioNumber}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="opacity-70">Titular:</span>
                      <span className="font-bold">{name || 'Solicitante'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-70">WhatsApp:</span>
                      <span className="font-bold text-emerald-100">{phone || '+57 3169008561'}</span>
                    </div>
                    {activeEntity === 'crediulep' && (
                      <>
                        <div className="flex justify-between pt-1 border-t border-white/10">
                          <span className="opacity-70">Monto Crédito:</span>
                          <span className="font-mono font-bold text-emerald-300">{formatCurrency(loanAmount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="opacity-70">Plazo:</span>
                          <span className="font-bold text-emerald-200">{loanTermDays} días</span>
                        </div>
                      </>
                    )}
                    {activeEntity === 'fundacion' && (
                      <div className="flex justify-between pt-1 border-t border-white/10">
                        <span className="opacity-70">Programa:</span>
                        <span className="font-bold text-amber-300">{programChoice}</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-white/10 pt-3 flex justify-between items-center gap-4">
                    <span className="font-mono text-[10px] tracking-widest text-emerald-200">ULEP-COL-{folioNumber}</span>
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center p-1">
                      <QrCode className="w-full h-full text-[#043303]" />
                    </div>
                  </div>
                </div>

                <div className="pt-2 space-y-4 max-w-sm mx-auto">
                  <a
                    href={`https://wa.me/573169008561?text=${encodeURIComponent(
                      `Hola, quisiera información sobre mi solicitud #${folioNumber}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Phone className="w-4 h-4" />
                    Enviar mensaje a WhatsApp (+57 3169008561)
                  </a>

                  <button
                    onClick={() => {
                      setStep(1);
                      setName('');
                      setPhone('');
                    }}
                    className="text-xs text-[#0ca609] font-bold hover:underline cursor-pointer block mx-auto"
                  >
                    Realizar otra consulta
                  </button>
                </div>
              </div>
            )}

            {/* ACTION BUTTONS (STEPS 1-2) */}
            {step < 3 && (
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={step === 1}
                  className={`px-5 py-3 rounded-2xl border border-slate-200 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                    step === 1
                      ? 'opacity-30 cursor-not-allowed text-slate-400'
                      : 'text-[#191919] hover:bg-slate-50'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Atrás
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-7 py-3.5 rounded-2xl bg-[#0ca609] hover:bg-[#0a8c07] text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-[#0ca609]/25 transition-all cursor-pointer"
                >
                  {step === 2 ? 'Enviar e Iniciar WhatsApp' : 'Continuar'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
