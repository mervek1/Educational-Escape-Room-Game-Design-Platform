
import React from 'react';
import { EscapeRoomGame } from '../types';
// Fixed missing BrainCircuit and Search imports
import { Clipboard, Map, Users, BookOpen, Clock, Lightbulb, CheckCircle, Info, Download, Copy, ExternalLink, ShieldCheck, BrainCircuit, Search } from 'lucide-react';

interface TeacherDashboardProps {
  game: EscapeRoomGame;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ game }) => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 space-y-10 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-slate-900 p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 scale-150">
             <BrainCircuit size={200} />
          </div>
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-indigo-500 rounded-full text-[10px] font-black uppercase tracking-widest">ÖĞRETMEN PANELİ</span>
                  <span className="px-3 py-1 bg-slate-700 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                    <ShieldCheck size={12} /> GÜVENLİ
                  </span>
                </div>
                <h2 className="text-5xl font-pirata tracking-wider mb-4 leading-tight">{game.title}</h2>
                <p className="text-slate-400 text-lg leading-relaxed font-medium">
                  Bu panel, oyunun pedagojik kurgusunu, cevap anahtarını ve uygulama notlarını içerir. 
                  Lütfen bu bilgileri öğrencilerle paylaşmadan önce inceleyin.
                </p>
              </div>
              <div className="flex flex-col gap-3 shrink-0">
                  <button className="bg-white text-slate-900 hover:bg-slate-100 px-6 py-4 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95">
                     <Download size={18}/> PDF OLARAK İNDİR
                  </button>
                  <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all border border-slate-700">
                     <Copy size={18}/> JSON VERİSİNİ KOPYALA
                  </button>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-50">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
            <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600 shadow-inner"><Users size={28}/></div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">HEDEF KİTLE</p>
              <p className="text-xl font-black text-slate-800">{game.target_grade}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
            <div className="bg-amber-50 p-4 rounded-2xl text-amber-600 shadow-inner"><Clock size={28}/></div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">PLANLANAN SÜRE</p>
              <p className="text-xl font-black text-slate-800">{game.duration_minutes} Dakika</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
            <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600 shadow-inner"><CheckCircle size={28}/></div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">ZORLUK SEVİYESİ</p>
              <p className="text-xl font-black text-slate-800 uppercase">{game.difficulty}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
            <div className="bg-rose-50 p-4 rounded-2xl text-rose-600 shadow-inner"><BookOpen size={28}/></div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">TOPLAM KAZANIM</p>
              <p className="text-xl font-black text-slate-800">{game.learning_objectives?.length || 0} Madde</p>
            </div>
          </div>
        </div>

        {/* Objectives Section */}
        <div className="p-10 border-t border-gray-100">
           <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
             <BookOpen size={16} /> ÖĞRENME KAZANIMLARI
           </h3>
           <div className="flex flex-wrap gap-3">
              {game.learning_objectives?.map((obj, i) => (
                <div key={i} className="bg-white border border-slate-200 px-5 py-3 rounded-2xl text-sm font-medium text-slate-700 shadow-sm flex items-center gap-3">
                   <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[10px] font-black">{i+1}</div>
                   {obj}
                </div>
              ))}
           </div>
        </div>

        {/* Map / Game Flow */}
        <div className="p-10 border-t border-gray-100 bg-white">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-10 flex items-center gap-2">
            <Map size={16} /> OYUN AKIŞI VE ÇÖZÜM REHBERİ
          </h3>
          
          <div className="space-y-16">
            {game.game_flow?.map((scene, sIdx) => (
              <div key={scene.scene_id || sIdx} className="relative pl-12 border-l-4 border-slate-100">
                <div className="absolute top-0 -left-[14px] w-6 h-6 rounded-full bg-white border-4 border-indigo-600 shadow-md"></div>
                
                <div className="bg-slate-50/50 rounded-[2rem] p-10 border border-slate-100 group hover:border-indigo-200 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                    <div>
                      <h4 className="text-3xl font-pirata text-slate-900 tracking-wide mb-1">{sIdx + 1}. Sahne: {scene.scene_title}</h4>
                      <p className="text-indigo-600 font-bold text-xs uppercase tracking-widest">ID: {scene.scene_id}</p>
                    </div>
                    <div className="px-6 py-2 bg-indigo-100 text-indigo-700 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-indigo-200">
                      ÖĞRENCİ HEDEFİ: {scene.goal}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-10">
                    <div>
                      <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">HİKÂYE AKIŞI</h5>
                      <p className="text-slate-600 text-lg leading-relaxed italic">{scene.narrative_text}</p>
                    </div>

                    <div className="space-y-6">
                      <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">BULMACA DETAYLARI</h5>
                      {scene.puzzles?.map(puzzle => (
                        <div key={puzzle.puzzle_id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-[4rem] flex items-center justify-center text-amber-500">
                             <Lightbulb size={32} opacity={0.3} />
                          </div>
                          
                          <div className="relative z-10">
                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest block mb-2">{puzzle.mechanic}</span>
                            <p className="text-xl font-bold text-slate-900 mb-4">{puzzle.data?.question}</p>
                            
                            <div className="space-y-4">
                              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                                <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-1">DOĞRU CEVAP</p>
                                <p className="text-lg font-mono font-black text-emerald-900">{puzzle.correct_answer}</p>
                              </div>
                              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">AÇIKLAMA</p>
                                <p className="text-sm text-slate-600 font-medium">{puzzle.answer_explanation}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Exploration Objects */}
                  <div className="mb-10 p-8 bg-white rounded-3xl border border-slate-100">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">KEŞFEDİLEBİLİR NESNELER</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {scene.interactive_objects?.map(obj => (
                        <div key={obj.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                           <div className="flex items-center gap-2 mb-2">
                             <Search size={14} className="text-indigo-500" />
                             <p className="font-black text-slate-800 text-sm uppercase tracking-tight">{obj.name}</p>
                           </div>
                           <p className="text-xs text-slate-500 italic leading-relaxed">{obj.description}</p>
                           {obj.reveals_hint_if_needed && (
                             <span className="inline-block mt-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-[9px] font-black rounded-full uppercase tracking-tighter">İPUCU TAŞIYOR</span>
                           )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Teacher Notes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
                     <div>
                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">DİKKAT EDİLECEK NOKTALAR</h5>
                        <ul className="space-y-3">
                           {scene.teacher_notes?.common_misconceptions?.map((m, i) => (
                             <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                               <div className="mt-1 text-rose-500"><Info size={14}/></div>
                               {m}
                             </li>
                           ))}
                        </ul>
                     </div>
                     <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
                        <h5 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">FARKLILAŞTIRMA STRATEJİLERİ</h5>
                        <div className="space-y-4">
                          <div>
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">DESTEK</p>
                            <p className="text-sm text-indigo-900 font-medium">{scene.teacher_notes?.differentiation?.support}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">İLERİ DÜZEY</p>
                            <p className="text-sm text-indigo-900 font-medium">{scene.teacher_notes?.differentiation?.extension}</p>
                          </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Finale Summary */}
        <div className="p-12 bg-slate-900 text-white rounded-b-[2.5rem]">
           <div className="max-w-4xl mx-auto">
              <h3 className="text-4xl font-pirata mb-6 flex items-center gap-4 text-amber-400">
                <ExternalLink size={32} /> FİNAL VE KAPANIŞ
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                   <p className="text-slate-300 text-xl leading-relaxed italic border-l-4 border-amber-400 pl-6 py-2">
                     {game.finale?.final_challenge}
                   </p>
                   <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-inner">
                      <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-2">FİNAL ŞİFRESİ</p>
                      <p className="text-5xl font-mono font-black text-white tracking-widest">{game.finale?.final_code}</p>
                   </div>
                </div>
                <div className="bg-white/5 backdrop-blur-md p-10 rounded-[2rem] border border-white/10">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">ÖĞRENCİ KAPANIŞ MESAJI</p>
                   <p className="text-lg text-slate-100 leading-relaxed font-medium">
                     {game.finale?.closure_text}
                   </p>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
