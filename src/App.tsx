import React, { useState } from 'react';
import { CONTENT } from './lib/content';
import { INITIAL_CLINICS } from './lib/clinics';
import { fetchGemini } from './lib/gemini';
import type { Lang, Clinic } from './types';

import Navbar from './components/Navbar';
import HomeView from './components/views/HomeView';
import BriefView from './components/views/BriefView';
import NavigatorView from './components/views/NavigatorView';
import EducationView from './components/views/EducationView';
import DirectoryView from './components/views/DirectoryView';
import EmergencyView from './components/views/EmergencyView';

const App = () => {
  // --- Routing ---
  const [view, setView] = useState('home');

  // --- Language ---
  const [lang, setLang] = useState<Lang>('es');
  const t = CONTENT[lang];

  // --- AI Brief (symptom summary) ---
  const [symptomsInput, setSymptomsInput]   = useState('');
  const [clinicalOutput, setClinicalOutput] = useState('');
  const [isTranslating, setIsTranslating]   = useState(false);

  const handleGenerateSummary = async () => {
    if (!symptomsInput) return;
    setIsTranslating(true);
    try {
      const result = await fetchGemini(symptomsInput, t.summarySystem);
      setClinicalOutput(result || t.summaryError);
    } catch {
      setClinicalOutput(t.summaryError);
    } finally {
      setIsTranslating(false);
    }
  };

  // --- AI Chat ---
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAskingAI, setIsAskingAI] = useState(false);

  const handleAskAI = async () => {
    if (!aiQuestion) return;
    setIsAskingAI(true);
    try {
      const result = await fetchGemini(aiQuestion, t.aiSystem);
      setAiResponse(result || t.aiError);
    } catch {
      setAiResponse(t.aiError);
    } finally {
      setIsAskingAI(false);
    }
  };

  // --- Navigator ---
  const [navigatorStep, setNavigatorStep] = useState(0);
  const handleNextStep = () => setNavigatorStep(s => Math.min(s + 1, 2));

  // --- Education ---
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  // --- Directory ---
  const [clinics, setClinics]   = useState<Clinic[]>(INITIAL_CLINICS);
  const [filter, setFilter]     = useState('all');

  const handleVerify = (id: number) => {
    setClinics(prev =>
      prev.map(c => c.id === id ? { ...c, verifiedCount: c.verifiedCount + 1, lastVerifiedKey: 'justNow' as const } : c)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar
        view={view}
        lang={lang}
        t={t}
        onBack={() => setView('home')}
        onSetLang={setLang}
      />

      <main className="max-w-2xl mx-auto px-4 pb-12">
        {view === 'home' && (
          <HomeView
            t={t}
            onNavigate={setView}
            aiQuestion={aiQuestion}
            setAiQuestion={setAiQuestion}
            aiResponse={aiResponse}
            isAskingAI={isAskingAI}
            onAskAI={handleAskAI}
          />
        )}
        {view === 'brief' && (
          <BriefView
            t={t}
            symptomsInput={symptomsInput}
            setSymptomsInput={setSymptomsInput}
            clinicalOutput={clinicalOutput}
            isTranslating={isTranslating}
            onGenerate={handleGenerateSummary}
          />
        )}
        {view === 'navigator' && (
          <NavigatorView
            t={t}
            step={navigatorStep}
            onNext={handleNextStep}
          />
        )}
        {view === 'education' && (
          <EducationView
            t={t}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />
        )}
        {view === 'directory' && (
          <DirectoryView
            t={t}
            clinics={clinics}
            filter={filter}
            setFilter={setFilter}
            onVerify={handleVerify}
          />
        )}
        {view === 'emergency' && (
          <EmergencyView t={t} lang={lang} />
        )}
      </main>
    </div>
  );
};

export default App;
