import React from 'react';
import { Sparkles, Copy, Printer } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import type { T } from '../../types';

interface BriefViewProps {
  t: T;
  symptomsInput: string;
  setSymptomsInput: (v: string) => void;
  clinicalOutput: string;
  isTranslating: boolean;
  onGenerate: () => void;
}

const BriefView = ({ t, symptomsInput, setSymptomsInput, clinicalOutput, isTranslating, onGenerate }: BriefViewProps) => (
  <div className="space-y-6 pt-4">
    <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
      <Sparkles className="text-blue-600" /> {t.brief}
    </h2>

    <Card>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{t.symptomsLabel}</label>
      <textarea
        rows={5}
        value={symptomsInput}
        onChange={e => setSymptomsInput(e.target.value)}
        placeholder={t.symptomsPlaceholder}
        className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
      />
      <Button className="w-full mt-3" isLoading={isTranslating} onClick={onGenerate}>
        <Sparkles size={16} /> {t.generateBtn}
      </Button>
    </Card>

    {clinicalOutput && (
      <Card className="bg-blue-50 border-blue-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-blue-800">{t.summaryTitle}</h3>
          <div className="flex gap-2">
            <button
              onClick={() => navigator.clipboard.writeText(clinicalOutput)}
              className="p-2 rounded-lg hover:bg-blue-200 text-blue-600 transition-colors"
            >
              <Copy size={16} />
            </button>
            <button
              onClick={() => window.print()}
              className="p-2 rounded-lg hover:bg-blue-200 text-blue-600 transition-colors"
            >
              <Printer size={16} />
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-700 whitespace-pre-wrap">{clinicalOutput}</p>
      </Card>
    )}
  </div>
);

export default BriefView;
