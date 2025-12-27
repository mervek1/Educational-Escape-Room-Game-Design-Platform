
import React, { useState, useEffect } from 'react';
import { EscapeRoomGame } from './types';
import { generateEscapeRoom } from './services/geminiService';
import GameRenderer from './components/GameRenderer';
import TeacherDashboard from './components/TeacherDashboard';
import { 
  Sparkles, 
  Settings, 
  Play, 
  LayoutDashboard, 
  Loader2, 
  Send, 
  BrainCircuit, 
  PenTool, 
  Layers,
  GraduationCap,
  Clock,
  Zap,
  Palette,
  ArrowRight,
  Info
} from 'lucide-react';

type ViewMode = 'config' | 'generating' | 'playing' | 'dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('config');
  const [inputMode, setInputMode] = useState<'MODE_A' | 'MODE_B'>('MODE_A');
  const [game, setGame] = useState<EscapeRoomGame | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State (Mode A)
  const [formData, setFormData] = useState({
    target_grade: '4. Sınıf',
    subject_format: 'single_discipline',
    subjects: 'Fen Bilimleri',
    learning_objectives: 'Işık ve ses kaynaklarını ayırt eder.',
    duration_minutes: 30,
    difficulty: 'medium',
    theme: 'Gizemli Orman',
    player_format: 'individual'
  });

  // Prompt State (Mode B)
  const [freePrompt, setFreePrompt] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setView('generating');

    let inputString = '';
    if (inputMode === 'MODE_A') {
      inputString = `MODE_A: 
        Grade: ${formData.target_grade}, 
        Format: ${formData.subject_format}, 
        Subjects: ${formData.subjects}, 
        Objectives: ${formData.learning_objectives}, 
        Duration: ${formData.duration_minutes}, 
        Difficulty: ${formData.difficulty}, 
        Theme: ${formData.theme},
        Format: ${formData.player_format}`;
    } else {
      inputString = `MODE_B: ${freePrompt}`;
    }

    try {
      const generatedGame = await generateEscapeRoom(inputString);
      setGame(generatedGame);
      setView('dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bilinmeyen bir hata oluştu.');
      setView('config');
    } finally {
      setLoading(false);
    }
  };

  const renderHeader = () => (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('config')}>
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">EduEscape</h1>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">AI Escape Designer</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {game && (
              <>
                <button 
                  onClick={() => setView('dashboard')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${view === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <LayoutDashboard size={18} /> Panel
                </button>
                <button 
                  onClick={() => setView('playing')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${view === 'playing' ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <Play size={18} /> Oyunu Başlat
                </button>
              </>
            )}
            {!game && view === 'config' && (
               <div className="hidden md:block text-sm font-medium text-gray-400">
                  Tasarlamaya Başla
               </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );

  const renderConfig = () => (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-pirata text-indigo-900 mb-4 tracking-wide">Dijital Kaçış Odası Tasarla</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Öğrencileriniz için kazanımlarla uyumlu, sürükleyici ve eğitsel bir dijital macera oluşturun.
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="flex border-b border-gray-100">
          <button 
            onClick={() => setInputMode('MODE_A')}
            className={`flex-1 py-5 text-sm font-bold transition-all flex items-center justify-center gap-2 ${inputMode === 'MODE_A' ? 'text-indigo-600 bg-indigo-50/50 border-b-2 border-indigo-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <Layers size={18} /> Yapılandırılmış Form
          </button>
          <button 
            onClick={() => setInputMode('MODE_B')}
            className={`flex-1 py-5 text-sm font-bold transition-all flex items-center justify-center gap-2 ${inputMode === 'MODE_B' ? 'text-indigo-600 bg-indigo-50/50 border-b-2 border-indigo-600' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <PenTool size={18} /> Serbest Metin
          </button>
        </div>

        <div className="p-8">
          {inputMode === 'MODE_A' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                    <GraduationCap size={16} className="text-indigo-500"/> Sınıf Seviyesi
                  </label>
                  <input 
                    type="text" 
                    value={formData.target_grade}
                    onChange={e => setFormData({...formData, target_grade: e.target.value})}
                    placeholder="Örn: 5. Sınıf"
                    className="w-full p-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                    <Sparkles size={16} className="text-indigo-500"/> Ders / Konu
                  </label>
                  <input 
                    type="text" 
                    value={formData.subjects}
                    onChange={e => setFormData({...formData, subjects: e.target.value})}
                    placeholder="Örn: Matematik - Kesirler"
                    className="w-full p-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                    <Clock size={16} className="text-indigo-500"/> Hedef Süre (Dakika)
                  </label>
                  <select 
                    value={formData.duration_minutes}
                    onChange={e => setFormData({...formData, duration_minutes: parseInt(e.target.value)})}
                    className="w-full p-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all"
                  >
                    <option value={15}>15-20 Dakika (Hızlı)</option>
                    <option value={30}>30-40 Dakika (Standart)</option>
                    <option value={45}>45-60 Dakika (Kapsamlı)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                    <Zap size={16} className="text-indigo-500"/> Kazanımlar
                  </label>
                  <textarea 
                    value={formData.learning_objectives}
                    onChange={e => setFormData({...formData, learning_objectives: e.target.value})}
                    placeholder="Öğrencilerin bu oyunda neyi başarmasını istiyorsunuz?"
                    className="w-full p-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all h-24 resize-none"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                    <Palette size={16} className="text-indigo-500"/> Tema Tercihi
                  </label>
                  <input 
                    type="text" 
                    value={formData.theme}
                    onChange={e => setFormData({...formData, theme: e.target.value})}
                    placeholder="Örn: Uzay İstasyonu, Piramitler..."
                    className="w-full p-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                    Zorluk Seviyesi
                  </label>
                  <div className="flex gap-2">
                    {['easy', 'medium', 'hard'].map(level => (
                      <button
                        key={level}
                        onClick={() => setFormData({...formData, difficulty: level})}
                        className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold uppercase tracking-wider border-2 transition-all ${formData.difficulty === level ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' : 'bg-white border-gray-100 text-gray-400 hover:border-indigo-200'}`}
                      >
                        {level === 'easy' ? 'Kolay' : level === 'medium' ? 'Orta' : 'Zor'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">
                <PenTool size={16} className="text-indigo-500"/> Serbest Tasarım Alanı
              </label>
              <textarea 
                value={freePrompt}
                onChange={e => setFreePrompt(e.target.value)}
                placeholder="Örn: 9. Sınıf öğrencileri için kimyasal tepkimeler üzerine bir dedektiflik hikâyesi olsun. Süre 40 dakika, zorluk orta seviye..."
                className="w-full p-6 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-indigo-500 focus:bg-white outline-none transition-all h-64 resize-none text-lg leading-relaxed shadow-inner"
              />
              <p className="text-xs text-gray-400 italic">Yapay zekâ eksik bilgileri sizin yerinize tamamlayacak ve tutarlı bir oyun kurgulayacaktır.</p>
            </div>
          )}

          <div className="mt-10">
            <button 
              onClick={handleGenerate}
              disabled={loading || (inputMode === 'MODE_B' && !freePrompt.trim())}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white font-bold py-5 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 text-lg"
            >
              {loading ? (
                <> <Loader2 className="animate-spin" /> Tasarlanıyor...</>
              ) : (
                <> <Send size={20} /> Macerayı Oluştur <ArrowRight size={20} /></>
              )}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-xl text-red-700 flex items-center gap-3">
           <Info size={20}/>
           <p className="text-sm font-medium">{error}</p>
        </div>
      )}
    </div>
  );

  const renderGenerating = () => (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-indigo-600">
           <Sparkles size={48} className="animate-pulse" />
        </div>
      </div>
      <h2 className="text-3xl font-pirata text-indigo-900 mb-4 tracking-wider">Yapay Zekâ Labirentleri İnşa Ediyor...</h2>
      <div className="max-w-md text-gray-500 space-y-2">
        <p className="text-sm">Hikâye akışı kurgulanıyor...</p>
        <p className="text-sm">Kazanımlara uygun bulmacalar üretiliyor...</p>
        <p className="text-sm">Dijital ipucu sistemi yapılandırılıyor...</p>
      </div>
      <div className="mt-8 bg-indigo-50 px-6 py-2 rounded-full text-indigo-700 text-xs font-bold uppercase tracking-widest animate-pulse">
        Lütfen bekleyin
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {renderHeader()}
      
      <main className="pb-24">
        {view === 'config' && renderConfig()}
        {view === 'generating' && renderGenerating()}
        {view === 'playing' && game && (
          <GameRenderer game={game} onExit={() => setView('dashboard')} />
        )}
        {view === 'dashboard' && game && (
          <TeacherDashboard game={game} />
        )}
      </main>

      {/* Persistent Footer Navigation for App Builder */}
      {/* Fix: Simplified the conditional check to avoid TypeScript narrowing issues that triggered "unintentional comparison" errors */}
      {game && (view === 'dashboard' || view === 'config') && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
           <div className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-2 flex items-center gap-1">
              <button 
                onClick={() => setView('config')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${view === 'config' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <Settings size={18} /> Yeni Tasarım
              </button>
              <div className="w-px h-8 bg-gray-200 mx-1"></div>
              <button 
                onClick={() => setView('dashboard')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${view === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <LayoutDashboard size={18} /> Panel
              </button>
              <button 
                onClick={() => setView('playing')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${view === 'playing' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'}`}
              >
                <Play size={18} /> Oyna
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
