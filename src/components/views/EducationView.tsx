import React from 'react';
import { BookOpen, FileText, CheckCircle2, Phone, ChevronDown } from 'lucide-react';
import Card from '../ui/Card';
import type { T } from '../../types';

interface EducationViewProps {
  t: T;
  expandedItem: number | null;
  setExpandedItem: (i: number | null) => void;
}

const EducationView = ({ t, expandedItem, setExpandedItem }: EducationViewProps) => {
  const items = [
    { title: t.edu1Title, icon: <FileText size={20} />,    content: t.edu1Content, color: 'blue'   },
    { title: t.edu2Title, icon: <CheckCircle2 size={20} />, content: t.edu2Content, color: 'green'  },
    { title: t.edu3Title, icon: <Phone size={20} />,        content: t.edu3Content, color: 'purple' },
  ];

  return (
    <div className="space-y-4 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
        <BookOpen className="text-green-600" /> {t.guide}
      </h2>

      {items.map((item, i) => (
        <Card key={i} className="cursor-pointer" onClick={() => setExpandedItem(expandedItem === i ? null : i)}>
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 text-${item.color}-600`}>
              {item.icon}
              <h3 className="font-bold text-gray-800">{item.title}</h3>
            </div>
            <ChevronDown size={18} className={`text-gray-400 transition-transform ${expandedItem === i ? 'rotate-180' : ''}`} />
          </div>
          {expandedItem === i && (
            <p className="text-sm text-gray-600 mt-3 pt-3 border-t border-gray-100">{item.content}</p>
          )}
        </Card>
      ))}
    </div>
  );
};

export default EducationView;
