import React, { useState } from 'react';
import { ShieldCheck, X, Phone, Building2, CreditCard, GraduationCap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handleLegalClick = (e: React.MouseEvent, docName: string) => {
    e.preventDefault();
    setActiveModal(docName);
  };

  return (
    <footer className="bg-slate-100 text-slate-900 pt-16 pb-12 relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-12 border-b border-slate-200">
          
          {/* Brand & Ecosystem Col - 5 Cols */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 p-1 flex items-center justify-center shadow-xs">
                <img src="/logo.svg" alt="(GRUPO ULEP)" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-display text-2xl font-black tracking-tight text-slate-900 leading-tight">
                  Group<span className="text-[#0ca609]">ULEP</span>
                </span>
                <span className="block text-[9px] text-[#0ca609] font-bold tracking-widest uppercase">GRUPO EMPRESARIAL & SOCIAL</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Ecosistema institucional unificado: dirección estratégica con <strong className="text-slate-900">GroupULEP</strong>, créditos accesibles e incluyentes mediante <strong className="text-slate-900">CrediULEP</strong> y educación para el trabajo con la <strong className="text-slate-900">Fundación ULEP</strong>.
            </p>

            <div className="flex items-center gap-3 text-slate-700 pt-2">
              <ShieldCheck className="w-5 h-5 text-[#0ca609] shrink-0" />
              <span className="text-xs font-semibold text-slate-700">Operaciones Seguras y Transparentes en Colombia</span>
            </div>
          </div>

          {/* Pillars Column - 3 Cols */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0ca609]">Unidades del Grupo</h4>
            <ul className="space-y-2.5 text-xs text-slate-700 font-bold">
              <li>
                <a href="#groupulep" className="hover:text-[#0ca609] transition-colors flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#0ca609]" />
                  <span>GroupULEP (Administración)</span>
                </a>
              </li>
              <li>
                <a href="#crediulep" className="hover:text-[#0ca609] transition-colors flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#0ca609]" />
                  <span>CrediULEP (Créditos Accesibles)</span>
                </a>
              </li>
              <li>
                <a href="#fundacion" className="hover:text-[#0ca609] transition-colors flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                  <span>Fundación ULEP (Educación)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/573169008561"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#087806] transition-colors text-[#0ca609] font-extrabold flex items-center gap-1 mt-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Atención WhatsApp: +57 3169008561</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal and Regulatory - 4 Cols */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0ca609]">Aviso Legal e Institucional</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              GroupULEP S.A.S. supervisa el cumplimiento legal e institucional de sus líneas operativas CrediULEP y Fundación ULEP.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2">
              <button
                onClick={(e) => handleLegalClick(e, 'Aviso de Privacidad')}
                className="text-xs text-slate-700 hover:text-[#0ca609] font-bold cursor-pointer"
              >
                Privacidad
              </button>
              <button
                onClick={(e) => handleLegalClick(e, 'Términos y Condiciones')}
                className="text-xs text-slate-700 hover:text-[#0ca609] font-bold cursor-pointer"
              >
                Términos
              </button>
              <button
                onClick={(e) => handleLegalClick(e, 'Gobernanza Corporativa')}
                className="text-xs text-slate-700 hover:text-[#0ca609] font-bold cursor-pointer"
              >
                Gobernanza
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-semibold">
          <span>&copy; {currentYear} GroupULEP S.A.S. — Todos los derechos reservados.</span>
          <span>Colombia</span>
        </div>
      </div>

      {/* Legal Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-[#042003]/80 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="bg-white max-w-md w-full rounded-[32px] p-6 text-[#191919] space-y-4 shadow-2xl relative border border-[#0ca609]/20">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#191919] transition-colors cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="space-y-1">
              <span className="text-[10px] text-[#0ca609] font-extrabold uppercase tracking-wider block">GroupULEP Colombia</span>
              <h3 className="font-display font-black text-xl">{activeModal}</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Términos legales, políticas institucionales y reglamentación aplicable a las entidades del grupo: GroupULEP, CrediULEP y la Fundación ULEP.
            </p>
            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-3 bg-[#0ca609] hover:bg-[#0a8c07] text-white font-bold text-xs rounded-2xl transition-all cursor-pointer shadow-md"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
