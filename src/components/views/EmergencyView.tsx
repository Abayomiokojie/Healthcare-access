import React from 'react';
import { AlertCircle, Phone } from 'lucide-react';
import Card from '../ui/Card';
import type { Lang, T } from '../../types';

interface EmergencyViewProps {
  t: T;
  lang: Lang;
}

const EmergencyView = ({ t, lang }: EmergencyViewProps) => {
  const helplines = [
    {
      label:  lang === 'es' ? 'Enfermera de turno (24/7)' : 'Nurse On Call (24/7)',
      number: '811',
    },
    {
      label:  lang === 'es' ? 'Crisis Salud Mental'     : 'Crisis Mental Health',
      number: '1-800-463-2338',
    },
    {
      label:  lang === 'es' ? 'Centro de Apoyo Toronto' : 'Distress Centre Toronto',
      number: '416-408-4357',
    },
  ];

  return (
    <div className="space-y-4 pt-4">
      <div className="bg-red-600 text-white rounded-2xl p-6 text-center">
        <AlertCircle size={48} className="mx-auto mb-3" />
        <h2 className="text-2xl font-black">{t.emergencyTitle}</h2>
        <p className="text-red-100 mt-1">{t.emergencyDesc}</p>
        <a
          href="tel:911"
          className="mt-4 inline-flex items-center gap-2 bg-white text-red-600 font-bold px-8 py-3 rounded-xl hover:bg-red-50 transition-all"
        >
          <Phone size={20} /> {t.call911}
        </a>
      </div>

      <Card>
        <h3 className="font-bold text-gray-800 mb-3">{t.helplines}</h3>
        <div className="space-y-3">
          {helplines.map(item => (
            <div key={item.number} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
              <a href={`tel:${item.number}`} className="flex items-center gap-1 text-blue-600 font-bold text-sm hover:text-blue-800">
                <Phone size={14} /> {item.number}
              </a>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default EmergencyView;
