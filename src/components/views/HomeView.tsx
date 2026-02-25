import React from 'react';
import { Stethoscope, AlertCircle, UserPlus, BookOpen, MapPin, ChevronRight, Sparkles, Send } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import type { T } from '../../types';

interface HomeViewProps {
  t: T;
  onNavigate: (view: string) => void;
  aiQuestion: string;
  setAiQuestion: (v: string) => void;
  aiResponse: string;
  isAskingAI: boolean;
  onAskAI: () => void;
}

const HomeView = ({ t, onNavigate, aiQuestion, setAiQuestion, aiResponse, isAskingAI, onAskAI }: HomeViewProps) => (
  <div className="space-y-8 pt-6">
    <header className="text-center">
      <div className="flex justify-center mb-4">
        <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg"><Stethoscope size={40} /></div>
      </div>
      <h1 className="text-3xl font-black text-gray-900">{t.welcome}</h1>
      <p className="text-gray-500 max-w-xs mx-auto">{t.subtitle}</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Button variant="danger"    className="h-32 flex-col" onClick={() => onNavigate('emergency')}><AlertCircle size={32} />{t.emergency}</Button>
      <Button variant="primary"   className="h-32 flex-col" onClick={() => onNavigate('navigator')}><UserPlus   size={32} />{t.find}</Button>
      <Button variant="secondary" className="h-32 flex-col" onClick={() => onNavigate('education')}><BookOpen   size={32} />{t.guide}</Button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="cursor-pointer border-2 hover:border-blue-400 flex items-center justify-between group" onClick={() => onNavigate('brief')}>
        <div className="flex items-center gap-4">
          <Sparkles className="text-blue-600 group-hover:scale-110" />
          <div className="text-left">
            <h3 className="font-bold">{t.brief}</h3>
            <p className="text-xs text-gray-400 italic">{t.briefSub}</p>
          </div>
        </div>
        <ChevronRight className="text-gray-300" />
      </Card>
      <Card className="cursor-pointer border-2 hover:border-green-400 flex items-center justify-between group" onClick={() => onNavigate('directory')}>
        <div className="flex items-center gap-4">
          <MapPin className="text-green-600 group-hover:scale-110" />
          <div className="text-left">
            <h3 className="font-bold">{t.dir}</h3>
            <p className="text-xs text-gray-400 italic">{t.dirSub}</p>
          </div>
        </div>
        <ChevronRight className="text-gray-300" />
      </Card>
    </div>

    <Card>
      <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
        <Sparkles size={18} className="text-purple-500" /> {t.aiTitle}
      </h3>
      <div className="flex gap-2">
        <input
          type="text"
          value={aiQuestion}
          onChange={e => setAiQuestion(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onAskAI()}
          placeholder={t.aiPlaceholder}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
        />
        <Button
          variant="outline"
          className="!px-4 !py-2 border-purple-400 text-purple-600 hover:bg-purple-50"
          isLoading={isAskingAI}
          onClick={onAskAI}
        >
          <Send size={16} />
        </Button>
      </div>
      {aiResponse && (
        <div className="mt-4 bg-purple-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap">{aiResponse}</div>
      )}
    </Card>
  </div>
);

export default HomeView;
