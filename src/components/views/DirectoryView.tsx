import React from 'react';
import { MapPin, Phone, ThumbsUp } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import type { Clinic, T } from '../../types';

type FilterKey = 'all' | 'spanish' | 'accepting';

interface DirectoryViewProps {
  t: T;
  clinics: Clinic[];
  filter: string;
  setFilter: (f: string) => void;
  onVerify: (id: number) => void;
}

const DirectoryView = ({ t, clinics, filter, setFilter, onVerify }: DirectoryViewProps) => {
  const filteredClinics = clinics.filter(c => {
    if (filter === 'spanish')   return c.isSpanish;
    if (filter === 'accepting') return c.isAccepting;
    return true;
  });

  const FILTERS: { key: FilterKey; label: string }[] = [
    { key: 'all',       label: t.filterAll       },
    { key: 'spanish',   label: t.filterSpanish   },
    { key: 'accepting', label: t.filterAccepting },
  ];

  return (
    <div className="space-y-4 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
        <MapPin className="text-green-600" /> {t.dir}
      </h2>

      <div className="flex gap-2 flex-wrap">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              filter === key ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredClinics.map(clinic => (
        <Card key={clinic.id}>
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-gray-900">{clinic.name}</h3>
                {clinic.isAccepting && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{t.accepting}</span>
                )}
                {clinic.isSpanish && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">🇪🇸</span>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-1"><MapPin size={12} /> {clinic.address}</p>
              <p className="text-sm text-gray-500 flex items-center gap-1"><Phone size={12} /> {clinic.phone}</p>
              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                <ThumbsUp size={10} /> {clinic.verifiedCount} {t.verifications} · {t[clinic.lastVerifiedKey]}
              </p>
            </div>
            <Button variant="outline" className="!px-3 !py-2 text-xs ml-2 flex-shrink-0" onClick={() => onVerify(clinic.id)}>
              <ThumbsUp size={14} /> {t.verifyBtn}
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default DirectoryView;
