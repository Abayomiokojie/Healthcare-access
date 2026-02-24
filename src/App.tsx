import React, { useState } from 'react';
import {
  Stethoscope,
  AlertCircle,
  UserPlus,
  BookOpen,
  ChevronRight,
  Globe,
  Phone,
  MapPin,
  FileText,
  CheckCircle2,
  ChevronDown,
  ThumbsUp,
  Loader2,
  Copy,
  Printer,
  Sparkles,
  Send
} from 'lucide-react';

// --- Gemini API Configuration ---
const API_KEY = ""; // Insert your Gemini API Key here

const fetchGemini = async (prompt: string, systemInstruction = "") => {
  let delay = 1000;
  for (let i = 0; i < 3; i++) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        })
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text as string;
    } catch (err) {
      if (i === 2) throw err;
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
};

// --- Mock Data ---
const INITIAL_CLINICS = [
  { id: 1, name: "Toronto Western Family Health Team", address: "399 Bathurst St, Toronto, ON", phone: "(416) 603-5888", isAccepting: true, isSpanish: true, verifiedCount: 24, lastVerified: "2 hours ago" },
  { id: 2, name: "Access Alliance Community Health", address: "340 College St, Toronto, ON", phone: "(416) 760-8677", isAccepting: true, isSpanish: true, verifiedCount: 45, lastVerified: "Today" },
  { id: 3, name: "Sherbourne Health Centre", address: "333 Sherbourne St, Toronto, ON", phone: "(416) 324-4100", isAccepting: false, isSpanish: false, verifiedCount: 18, lastVerified: "Yesterday" }
];

// --- Components ---

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  className?: string;
  isLoading?: boolean;
  children: React.ReactNode;
}

const Button = ({ children, variant = 'primary', className = '', isLoading = false, ...props }: ButtonProps) => {
  const variants: Record<string, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-green-600 text-white hover:bg-green-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
    ghost: 'text-gray-600 hover:bg-gray-100'
  };
  return (
    <button
      disabled={isLoading}
      className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70 disabled:active:scale-100 ${variants[variant]} ${className}`}
      {...props}
    >
      {isLoading ? <Loader2 className="animate-spin" size={20} /> : children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card = ({ children, className = "", ...props }: CardProps) => (
  <div
    className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-all ${className}`}
    {...props}
  >
    {children}
  </div>
);

// --- Main App ---

const NAVIGATOR_STEPS = [
  { title: "¿Tienes OHIP?", description: "Ontario Health Insurance Plan cubre la mayoría de servicios médicos.", action: "Solicitar OHIP" },
  { title: "Encuentra un médico de familia", description: "Con OHIP puedes registrarte en Health Care Connect.", action: "Ir a Health Care Connect" },
  { title: "Primera cita", description: "Prepara tu tarjeta OHIP, ID, y lista de medicamentos actuales.", action: "Lista de preparación" },
];

const EDUCATION_ITEMS = [
  { title: "OHIP & Cobertura", icon: <FileText size={20}/>, content: "OHIP cubre visitas al médico, hospitalizaciones y procedimientos de emergencia. No cubre dental, visión o medicamentos de receta.", color: "blue" },
  { title: "Tus Derechos", icon: <CheckCircle2 size={20}/>, content: "Tienes derecho a un intérprete gratuito, a entender tu diagnóstico, y a pedir una segunda opinión médica.", color: "green" },
  { title: "Línea de enfermería 24/7", icon: <Phone size={20}/>, content: "Llama al 811 para hablar con una enfermera registrada a cualquier hora del día o de la noche.", color: "purple" },
];

const App = () => {
  const [view, setView] = useState('home');
  const [lang, setLang] = useState('es');
  const [spanishInput, setSpanishInput] = useState("");
  const [clinicalOutput, setClinicalOutput] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [navigatorStep, setNavigatorStep] = useState(0);
  const [clinics, setClinics] = useState(INITIAL_CLINICS);
  const [filter, setFilter] = useState('all');
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAskingAI, setIsAskingAI] = useState(false);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const handleTranslate = async () => {
    if (!spanishInput) return;
    setIsTranslating(true);
    const systemPrompt = "Convert casual Spanish symptoms into a professional English clinical summary for an Ontario GP. Use sections: Clinical Summary, Chief Complaint, Duration, and Patient Statement.";
    try {
      const result = await fetchGemini(spanishInput, systemPrompt);
      setClinicalOutput(result ?? "No response received.");
    } catch {
      setClinicalOutput("Error generating summary.");
    } finally { setIsTranslating(false); }
  };

  const handleAskAI = async () => {
    if (!aiQuestion) return;
    setIsAskingAI(true);
    const systemPrompt = "Ontario Healthcare Expert. Answer newcomer questions in Spanish about OHIP, clinics, and rights.";
    try {
      const result = await fetchGemini(aiQuestion, systemPrompt);
      setAiResponse(result ?? "No response received.");
    } catch { setAiResponse("Error connecting to AI."); }
    finally { setIsAskingAI(false); }
  };

  const handleVerify = (id: number) => {
    setClinics(clinics.map(c => c.id === id ? { ...c, verifiedCount: c.verifiedCount + 1, lastVerified: "Ahora mismo" } : c));
  };

  const filteredClinics = clinics.filter(c => {
    if (filter === 'spanish') return c.isSpanish;
    if (filter === 'accepting') return c.isAccepting;
    return true;
  });

  const content: Record<string, Record<string, string>> = {
    es: { welcome: "Bienvenido a NavegaSalud", subtitle: "Navega el sistema de salud con confianza.", emergency: "Emergencia", find: "Buscar Médico", guide: "Guía Sistema", brief: "Resumen IA", dir: "Clínicas", back: "Volver" },
    en: { welcome: "Welcome to NavegaSalud", subtitle: "Navigate the health system with confidence.", emergency: "Emergency", find: "Find Doctor", guide: "System Guide", brief: "AI Summary", dir: "Clinics", back: "Back" }
  };
  const t = content[lang];

  // Views
  const renderHome = () => (
    <div className="space-y-8 pt-6 animate-in fade-in duration-500">
      <header className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg"><Stethoscope size={40} /></div>
        </div>
        <h1 className="text-3xl font-black text-gray-900">{t.welcome}</h1>
        <p className="text-gray-500 max-w-xs mx-auto">{t.subtitle}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button variant="danger" className="h-32 flex-col" onClick={() => setView('emergency')}><AlertCircle size={32} />{t.emergency}</Button>
        <Button variant="primary" className="h-32 flex-col" onClick={() => setView('navigator')}><UserPlus size={32} />{t.find}</Button>
        <Button variant="secondary" className="h-32 flex-col" onClick={() => setView('education')}><BookOpen size={32} />{t.guide}</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="cursor-pointer border-2 hover:border-blue-400 flex items-center justify-between group" onClick={() => setView('brief')}>
          <div className="flex items-center gap-4">
            <Sparkles className="text-blue-600 group-hover:scale-110" />
            <div className="text-left"><h3 className="font-bold">{t.brief}</h3><p className="text-xs text-gray-400 italic text-left">IA para el doctor.</p></div>
          </div>
          <ChevronRight className="text-gray-300" />
        </Card>
        <Card className="cursor-pointer border-2 hover:border-green-400 flex items-center justify-between group" onClick={() => setView('directory')}>
          <div className="flex items-center gap-4">
            <MapPin className="text-green-600 group-hover:scale-110" />
            <div className="text-left"><h3 className="font-bold">{t.dir}</h3><p className="text-xs text-gray-400 italic text-left">Verificadas hoy.</p></div>
          </div>
          <ChevronRight className="text-gray-300" />
        </Card>
      </div>
      {/* AI Ask Section */}
      <Card>
        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2"><Sparkles size={18} className="text-purple-500" /> Pregunta al asistente IA</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={aiQuestion}
            onChange={e => setAiQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAskAI()}
            placeholder="¿Cómo solicito OHIP sin documentos?"
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          <Button variant="outline" className="!px-4 !py-2 border-purple-400 text-purple-600 hover:bg-purple-50" isLoading={isAskingAI} onClick={handleAskAI}>
            <Send size={16} />
          </Button>
        </div>
        {aiResponse && (
          <div className="mt-4 bg-purple-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap">{aiResponse}</div>
        )}
      </Card>
    </div>
  );

  const renderBrief = () => (
    <div className="space-y-6 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2"><Sparkles className="text-blue-600" /> {t.brief}</h2>
      <Card>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Describe tus síntomas en español:</label>
        <textarea
          rows={5}
          value={spanishInput}
          onChange={e => setSpanishInput(e.target.value)}
          placeholder="Ej: Me duele mucho la cabeza desde ayer y tengo fiebre..."
          className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
        />
        <Button className="w-full mt-3" isLoading={isTranslating} onClick={handleTranslate}>
          <Sparkles size={16} /> Generar Resumen Clínico
        </Button>
      </Card>
      {clinicalOutput && (
        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-blue-800">Resumen para el Doctor</h3>
            <div className="flex gap-2">
              <button onClick={() => navigator.clipboard.writeText(clinicalOutput)} className="p-2 rounded-lg hover:bg-blue-200 text-blue-600 transition-colors"><Copy size={16} /></button>
              <button onClick={() => window.print()} className="p-2 rounded-lg hover:bg-blue-200 text-blue-600 transition-colors"><Printer size={16} /></button>
            </div>
          </div>
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{clinicalOutput}</p>
        </Card>
      )}
    </div>
  );

  const renderNavigator = () => (
    <div className="space-y-6 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2"><UserPlus className="text-blue-600" /> {t.find}</h2>
      <div className="flex gap-2 mb-4">
        {NAVIGATOR_STEPS.map((_, i) => (
          <div key={i} className={`flex-1 h-2 rounded-full transition-all ${i <= navigatorStep ? 'bg-blue-600' : 'bg-gray-200'}`} />
        ))}
      </div>
      {NAVIGATOR_STEPS.map((step, i) => (
        <Card key={i} className={`transition-all ${i === navigatorStep ? 'border-2 border-blue-400 shadow-md' : i < navigatorStep ? 'opacity-60' : 'opacity-40'}`}>
          <div className="flex items-start gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${i < navigatorStep ? 'bg-green-500 text-white' : i === navigatorStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              {i < navigatorStep ? <CheckCircle2 size={16} /> : i + 1}
            </div>
            <div className="flex-1">
              <h3 className="font-bold">{step.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{step.description}</p>
              {i === navigatorStep && (
                <Button className="mt-3" onClick={() => setNavigatorStep(s => Math.min(s + 1, NAVIGATOR_STEPS.length - 1))}>
                  {step.action} <ChevronRight size={16} />
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-4 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2"><BookOpen className="text-green-600" /> {t.guide}</h2>
      {EDUCATION_ITEMS.map((item, i) => (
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

  const renderDirectory = () => (
    <div className="space-y-4 pt-4">
      <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2"><MapPin className="text-green-600" /> {t.dir}</h2>
      <div className="flex gap-2">
        {['all', 'spanish', 'accepting'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {f === 'all' ? 'Todas' : f === 'spanish' ? '🇪🇸 Español' : '✅ Aceptando'}
          </button>
        ))}
      </div>
      {filteredClinics.map(clinic => (
        <Card key={clinic.id}>
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-gray-900">{clinic.name}</h3>
                {clinic.isAccepting && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">✓ Aceptando</span>}
                {clinic.isSpanish && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">🇪🇸</span>}
              </div>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-1"><MapPin size={12} /> {clinic.address}</p>
              <p className="text-sm text-gray-500 flex items-center gap-1"><Phone size={12} /> {clinic.phone}</p>
              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1"><ThumbsUp size={10} /> {clinic.verifiedCount} verificaciones · {clinic.lastVerified}</p>
            </div>
            <Button variant="outline" className="!px-3 !py-2 text-xs ml-2 flex-shrink-0" onClick={() => handleVerify(clinic.id)}>
              <ThumbsUp size={14} /> Verificar
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderEmergency = () => (
    <div className="space-y-4 pt-4">
      <div className="bg-red-600 text-white rounded-2xl p-6 text-center">
        <AlertCircle size={48} className="mx-auto mb-3" />
        <h2 className="text-2xl font-black">Emergencia</h2>
        <p className="text-red-100 mt-1">Si tu vida corre riesgo, llama al 911 inmediatamente.</p>
        <a href="tel:911" className="mt-4 inline-flex items-center gap-2 bg-white text-red-600 font-bold px-8 py-3 rounded-xl hover:bg-red-50 transition-all">
          <Phone size={20} /> Llamar 911
        </a>
      </div>
      <Card>
        <h3 className="font-bold text-gray-800 mb-3">Líneas de ayuda:</h3>
        <div className="space-y-3">
          {[
            { label: "Nurse On Call (24/7)", number: "811" },
            { label: "Crisis Mental Health", number: "1-800-463-2338" },
            { label: "Distress Centre Toronto", number: "416-408-4357" },
          ].map(item => (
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

  const viewMap: Record<string, () => React.ReactElement> = {
    home: renderHome,
    brief: renderBrief,
    navigator: renderNavigator,
    education: renderEducation,
    directory: renderDirectory,
    emergency: renderEmergency,
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top nav */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {view !== 'home' && (
              <button onClick={() => setView('home')} className="mr-2 text-gray-400 hover:text-gray-700 transition-colors">
                ← {t.back}
              </button>
            )}
            <Stethoscope size={20} className="text-blue-600" />
            <span className="font-black text-gray-900">NavegaSalud</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-gray-400" />
            <button onClick={() => setLang('es')} className={`text-sm font-medium ${lang === 'es' ? 'text-blue-600' : 'text-gray-400'}`}>ES</button>
            <span className="text-gray-300">|</span>
            <button onClick={() => setLang('en')} className={`text-sm font-medium ${lang === 'en' ? 'text-blue-600' : 'text-gray-400'}`}>EN</button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 pb-12">
        {(viewMap[view] ?? renderHome)()}
      </main>
    </div>
  );
};

export default App;
