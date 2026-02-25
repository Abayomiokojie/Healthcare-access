import React from 'react';
import { Stethoscope, Globe } from 'lucide-react';
import type { Lang, T } from '../types';

interface NavbarProps {
  view: string;
  lang: Lang;
  t: T;
  onBack: () => void;
  onSetLang: (l: Lang) => void;
}

const Navbar = ({ view, lang, t, onBack, onSetLang }: NavbarProps) => (
  <nav className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
    <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {view !== 'home' && (
          <button onClick={onBack} className="mr-2 text-gray-400 hover:text-gray-700 transition-colors">
            ← {t.back}
          </button>
        )}
        <Stethoscope size={20} className="text-blue-600" />
        <span className="font-black text-gray-900">NavegaSalud</span>
      </div>
      <div className="flex items-center gap-2">
        <Globe size={16} className="text-gray-400" />
        <button onClick={() => onSetLang('es')} className={`text-sm font-medium ${lang === 'es' ? 'text-blue-600' : 'text-gray-400'}`}>ES</button>
        <span className="text-gray-300">|</span>
        <button onClick={() => onSetLang('en')} className={`text-sm font-medium ${lang === 'en' ? 'text-blue-600' : 'text-gray-400'}`}>EN</button>
      </div>
    </div>
  </nav>
);

export default Navbar;
