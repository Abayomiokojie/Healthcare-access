import React from 'react';
import { UserPlus, CheckCircle2, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import type { T } from '../../types';

interface NavigatorViewProps {
  t: T;
  step: number;
  onNext: () => void;
}

const NavigatorView = ({ t, step, onNext }: NavigatorViewProps) => {
  const steps = [
    { title: t.navStep1Title, description: t.navStep1Desc, action: t.navStep1Action },
    { title: t.navStep2Title, description: t.navStep2Desc, action: t.navStep2Action },
    { title: t.navStep3Title, description: t.navStep3Desc, action: t.navStep3Action },
  ];

  return (
    <div className="space-y-6 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
        <UserPlus className="text-blue-600" /> {t.find}
      </h2>

      {/* Progress bar */}
      <div className="flex gap-2">
        {steps.map((_, i) => (
          <div key={i} className={`flex-1 h-2 rounded-full transition-all ${i <= step ? 'bg-blue-600' : 'bg-gray-200'}`} />
        ))}
      </div>

      {steps.map((s, i) => (
        <Card key={i} className={`transition-all ${i === step ? 'border-2 border-blue-400 shadow-md' : i < step ? 'opacity-60' : 'opacity-40'}`}>
          <div className="flex items-start gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
              i < step ? 'bg-green-500 text-white' : i === step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {i < step ? <CheckCircle2 size={16} /> : i + 1}
            </div>
            <div className="flex-1">
              <h3 className="font-bold">{s.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{s.description}</p>
              {i === step && (
                <Button className="mt-3" onClick={onNext}>
                  {s.action} <ChevronRight size={16} />
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default NavigatorView;
