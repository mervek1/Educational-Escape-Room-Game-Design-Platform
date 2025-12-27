
import React, { useState, useEffect } from 'react';
import { EscapeRoomGame, Scene, Puzzle, InteractiveObject } from '../types';
import { 
  Key, 
  Lock, 
  Lightbulb, 
  User, 
  ChevronRight, 
  CheckCircle, 
  Info, 
  Search, 
  X, 
  BrainCircuit, 
  Clock,
  Sparkles,
  Map as MapIcon,
  ShieldCheck,
  Compass
} from 'lucide-react';

interface GameRendererProps {
  game: EscapeRoomGame;
  onExit: () => void;
}

const GameRenderer: React.FC<GameRendererProps> = ({ game, onExit }) => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'finale'>('intro');
  const [activePuzzle, setActivePuzzle] = useState<Puzzle | null>(null);
  const [activeObject, setActiveObject] = useState<InteractiveObject | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [inventory, setInventory] = useState<string[]>([]);
  const [discoveredObjects, setDiscoveredObjects] = useState<Set<string>>(new Set());

  const currentScene = game.game_flow?.[currentSceneIndex];

  useEffect(() => {
    // Reset puzzle states when scene changes
    setActivePuzzle(null);
    setActiveObject(null);
    setUserAnswer('');
    setHintLevel(0);
    setFeedback(null);
  }, [currentSceneIndex]);

  if (!currentScene && gameState === 'playing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
          <Info className="mx-auto text-indigo-500 mb-4" size={48} />
          <h2 className="text-xl font-bold text-gray-900">Sahne Yüklenemedi</h2>
          <button onClick={onExit} className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold">Geri Dön</button>
        </div>
      </div>
    );
  }

  const handleStartGame = () => setGameState('playing');

  const handlePuzzleSubmit = () => {
    if (!activePuzzle) return;

    const isCorrect = activePuzzle.validation_rule === 'case_insensitive'
      ? userAnswer.toLowerCase().trim() === activePuzzle.correct_answer.toLowerCase().trim()
      : userAnswer.trim() === activePuzzle.correct_answer.trim();

    if (isCorrect) {
      setFeedback({ type: 'success', message: activePuzzle.feedback.on_correct });
      setInventory([...inventory, activePuzzle.unlock.unlock_code_generated]);
      
      setTimeout(() => {
        setFeedback(null);
        setActivePuzzle(null);
        setUserAnswer('');
        setHintLevel(0);
        
        const nextSceneId = activePuzzle.unlock.unlocks_scene_id;
        const nextIdx = game.game_flow.findIndex(s => s.scene_id === nextSceneId);
        if (nextIdx !== -1) {
          setCurrentSceneIndex(nextIdx);
        } else if (currentSceneIndex === game.game_flow.length - 1) {
          setGameState('finale');
        }
      }, 2000);
    } else {
      setFeedback({ type: 'error', message: activePuzzle.feedback.on_incorrect });
    }
  };

  const handleObjectClick = (obj: InteractiveObject) => {
    setDiscoveredObjects(prev => new Set(prev).add(obj.id));
    setActiveObject(obj);

    if (obj.on_click?.type === 'start_puzzle') {
      const puzzle = currentScene.puzzles.find(p => p.puzzle_id === obj.on_click?.payload_ref);
      if (puzzle) setActivePuzzle(puzzle);
    }
  };

  const renderIntro = () => (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="mb-8 flex justify-center">
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-indigo-500/20 rounded-full animate-pulse"></div>
          <Sparkles className="text-indigo-600 relative z-10 w-24 h-24" />
        </div>
      </div>
      <h1 className="text-7xl font-pirata text-indigo-950 mb-6 tracking-widest">{game.title}</h1>
      <div className="bg-white/70 backdrop-blur-md rounded-[3rem] shadow-2xl p-12 border border-white/40 ring-1 ring-black/5">
        <p className="text-3xl text-slate-800 italic leading-relaxed font-light mb-10">
          "{game.story?.premise}"
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white/50 p-4 rounded-2xl border border-indigo-100 shadow-sm">
            <User className="mx-auto mb-2 text-indigo-500" size={20} />
            <span className="block text-xs font-black text-slate-400 uppercase tracking-widest">Sınıf</span>
            <span className="font-bold text-slate-900">{game.target_grade}</span>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-amber-100 shadow-sm">
            <ShieldCheck className="mx-auto mb-2 text-amber-500" size={20} />
            <span className="block text-xs font-black text-slate-400 uppercase tracking-widest">Zorluk</span>
            <span className="font-bold text-slate-900 uppercase">{game.difficulty}</span>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-rose-100 shadow-sm">
            <Clock className="mx-auto mb-2 text-rose-500" size={20} />
            <span className="block text-xs font-black text-slate-400 uppercase tracking-widest">Süre</span>
            <span className="font-bold text-slate-900">{game.duration_minutes} Dakika</span>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-emerald-100 shadow-sm">
            <Compass className="mx-auto mb-2 text-emerald-500" size={20} />
            <span className="block text-xs font-black text-slate-400 uppercase tracking-widest">Tema</span>
            <span className="font-bold text-slate-900 uppercase">{game.story?.tone}</span>
          </div>
        </div>

        <button
          onClick={handleStartGame}
          className="group relative bg-indigo-600 hover:bg-indigo-700 text-white font-black py-6 px-16 rounded-[2rem] text-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_-15px_rgba(79,70,229,0.5)] flex items-center gap-4 mx-auto overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          KEŞFE BAŞLA <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );

  const renderScene = () => {
    const isRoomView = currentScene.ui?.layout === 'map_or_room_view';
    const bgAsset = currentScene.ui?.background_asset_ref || `scene_${currentScene.scene_id}`;
    
    return (
      <div className="max-w-7xl mx-auto py-4 px-4 animate-in fade-in duration-500 flex flex-col gap-6 h-[calc(100vh-140px)]">
        {/* Progress Tracker */}
        <div className="flex items-center gap-4 bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-white/50">
          <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden flex shadow-inner">
            {game.game_flow.map((_, i) => (
              <div 
                key={i} 
                className={`flex-1 transition-all duration-700 ${i < currentSceneIndex ? 'bg-indigo-600' : i === currentSceneIndex ? 'bg-indigo-400 animate-pulse' : 'bg-transparent'}`}
                style={{ borderRight: i < game.game_flow.length - 1 ? '1px solid rgba(255,255,255,0.3)' : 'none' }}
              />
            ))}
          </div>
          <span className="text-[10px] font-black text-indigo-900 tracking-widest whitespace-nowrap">
            İLERLEME: %{Math.round((currentSceneIndex / game.game_flow.length) * 100)}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
          {/* Exploration Window */}
          <div className="lg:col-span-3 bg-slate-900 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border-4 border-white ring-1 ring-slate-200">
            <img 
              src={`https://picsum.photos/seed/${bgAsset}/1600/900`} 
              alt="Scene"
              className="absolute inset-0 w-full h-full object-cover opacity-60 transition-all duration-[2s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30"></div>
            
            {/* Scene Header (Overlay) */}
            <div className="absolute top-8 left-8 z-10">
               <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-2 block w-fit">BÖLÜM {currentSceneIndex + 1}</span>
               <h2 className="text-4xl font-pirata text-white tracking-widest drop-shadow-xl">{currentScene.scene_title}</h2>
               <p className="text-indigo-200 text-sm font-medium mt-1 drop-shadow-md">Hedef: {currentScene.goal}</p>
            </div>

            {/* Hotspots */}
            {isRoomView && currentScene.interactive_objects?.map(obj => (
              obj.hotspot && (
                <button
                  key={obj.id}
                  onClick={() => handleObjectClick(obj)}
                  className={`absolute z-20 group transition-all duration-300 hover:scale-110`}
                  style={{
                    left: `${obj.hotspot.x * 100}%`,
                    top: `${obj.hotspot.y * 100}%`,
                    width: `${obj.hotspot.w * 100}%`,
                    height: `${obj.hotspot.h * 100}%`,
                  }}
                >
                  <div className={`w-full h-full rounded-2xl flex items-center justify-center border-2 border-dashed border-white/20 hover:border-white/60 hover:bg-white/5 transition-all relative ${discoveredObjects.has(obj.id) ? 'bg-indigo-500/10' : ''}`}>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold absolute -bottom-8 whitespace-nowrap">
                      {obj.name}
                    </div>
                    {discoveredObjects.has(obj.id) && (
                      <CheckCircle className="text-indigo-400 absolute top-2 right-2" size={12} />
                    )}
                  </div>
                </button>
              )
            ))}

            {/* Manual Exploration List (For fallback or mobile) */}
            {!isRoomView && (
              <div className="absolute inset-0 p-12 overflow-y-auto grid grid-cols-2 gap-4 items-center">
                 {currentScene.interactive_objects?.map(obj => (
                   <button
                    key={obj.id}
                    onClick={() => handleObjectClick(obj)}
                    className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-white hover:bg-white/20 transition-all flex items-center gap-4 group"
                   >
                     <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-indigo-500/50 transition-colors">
                       <Search size={24} />
                     </div>
                     <div className="text-left">
                       <p className="font-black uppercase tracking-widest text-xs text-indigo-300">KEŞFET</p>
                       <p className="font-bold text-lg">{obj.name}</p>
                     </div>
                   </button>
                 ))}
              </div>
            )}

            {/* Narrative Area (Bottom Overlay) */}
            <div className="absolute bottom-8 left-8 right-8 z-10 pointer-events-none">
              <div className="bg-slate-950/60 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 text-slate-100 shadow-2xl">
                 <p className="text-lg leading-relaxed italic font-medium">
                   {currentScene.narrative_text}
                 </p>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-800 flex-1 flex flex-col">
              <h3 className="text-2xl font-pirata mb-6 flex items-center gap-3 border-b border-slate-800 pb-4 text-amber-400">
                <Key size={24} /> ENVANTER
              </h3>
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {inventory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-30">
                     <Lock size={48} className="mb-4" />
                     <p className="text-xs font-bold uppercase tracking-widest text-center px-4">Henüz bir anahtar veya kod bulamadın</p>
                  </div>
                ) : (
                  inventory.map((item, idx) => (
                    <div key={idx} className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center justify-between font-mono animate-in zoom-in">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500"><Key size={16}/></div>
                         <span className="font-bold text-amber-400 tracking-tighter">{item}</span>
                       </div>
                       <CheckCircle size={14} className="text-green-500" />
                    </div>
                  ))
                )}
              </div>
              
              <div className="mt-6">
                {currentScene.puzzles?.map(p => (
                  <button
                    key={p.puzzle_id}
                    onClick={() => setActivePuzzle(p)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 px-6 rounded-2xl shadow-xl flex items-center justify-center gap-2 transform transition hover:scale-[1.02] active:scale-95 text-xs uppercase tracking-[0.2em]"
                  >
                    <Lock size={18} /> BULMAYI ÇÖZ
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDiscoveryModal = () => (
    activeObject && !activePuzzle && (
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6 z-[60] animate-in fade-in duration-300">
         <div className="bg-white rounded-[3rem] shadow-2xl max-w-xl w-full overflow-hidden border border-slate-200">
            <div className="p-10 text-center relative">
               <button onClick={() => setActiveObject(null)} className="absolute top-8 right-8 p-2 text-slate-300 hover:text-rose-600 transition-colors">
                 <X size={32} />
               </button>
               
               <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-8 text-indigo-600 shadow-inner">
                 <Search size={40} />
               </div>
               
               <h3 className="text-4xl font-pirata text-slate-900 mb-4 tracking-wider">{activeObject.name}</h3>
               
               <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 mb-10 shadow-inner">
                 <p className="text-xl text-slate-700 italic leading-relaxed font-medium">
                   {activeObject.description}
                 </p>
               </div>
               
               <button 
                 onClick={() => {
                   if (activeObject.on_click?.type === 'start_puzzle') {
                     const puzzle = currentScene.puzzles.find(p => p.puzzle_id === activeObject.on_click?.payload_ref);
                     if (puzzle) {
                       setActivePuzzle(puzzle);
                       return;
                     }
                   }
                   setActiveObject(null);
                 }}
                 className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-slate-800 transition-all shadow-xl text-lg uppercase tracking-widest"
               >
                 {activeObject.on_click?.type === 'start_puzzle' ? 'BULMACAYI BAŞLAT' : 'KEŞFE DEVAM ET'}
               </button>
            </div>
         </div>
      </div>
    )
  );

  const renderPuzzleModal = () => (
    activePuzzle && (
      <div className="fixed inset-0 bg-indigo-950/95 backdrop-blur-2xl flex items-center justify-center p-6 z-[70] animate-in fade-in zoom-in duration-300">
        <div className="bg-white rounded-[3rem] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)] max-w-xl w-full overflow-hidden border border-white/20">
          <div className="bg-indigo-600 px-10 py-8 text-white flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 rotate-12">
               <Sparkles size={160} />
            </div>
            <div className="relative z-10">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-200 block mb-1">{activePuzzle.mechanic}</span>
              <h3 className="text-3xl font-pirata tracking-widest uppercase">Zihin Kilidi</h3>
            </div>
            <button onClick={() => {setActivePuzzle(null); setFeedback(null);}} className="text-white/60 hover:text-white relative z-10 p-2 transition-colors">
              <X size={32} />
            </button>
          </div>
          
          <div className="p-12">
            <div className="bg-indigo-50 border-l-8 border-indigo-600 p-8 rounded-r-3xl mb-10 shadow-sm">
              <p className="text-indigo-950 font-black text-xl leading-tight">{activePuzzle.prompt_to_student}</p>
            </div>
            
            <div className="mb-10">
              <p className="text-slate-800 text-2xl font-bold leading-snug">{activePuzzle.data?.question}</p>
            </div>

            <div className="mb-10 relative">
              <input
                type="text"
                autoFocus
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder={activePuzzle.data?.answer_format_hint || "Cevabını buraya yaz..."}
                className="w-full p-8 bg-slate-50 border-4 border-slate-100 rounded-[2rem] focus:border-indigo-600 focus:bg-white outline-none text-3xl font-mono text-center shadow-inner transition-all placeholder:text-slate-300"
                onKeyDown={(e) => e.key === 'Enter' && handlePuzzleSubmit()}
              />
            </div>

            {feedback && (
              <div className={`mb-10 p-8 rounded-[2rem] flex items-center gap-6 animate-in slide-in-from-top-6 duration-300 ${feedback.type === 'success' ? 'bg-green-100 text-green-900 border-2 border-green-200' : 'bg-rose-100 text-rose-900 border-2 border-rose-200'}`}>
                 <div className={`p-4 rounded-2xl ${feedback.type === 'success' ? 'bg-green-200 text-green-700' : 'bg-rose-200 text-rose-700'}`}>
                   {feedback.type === 'success' ? <CheckCircle size={32} /> : <Info size={32} />}
                 </div>
                 <p className="font-black text-xl leading-tight uppercase tracking-tight">{feedback.message}</p>
              </div>
            )}

            <div className="flex items-stretch gap-6">
              <button
                onClick={handlePuzzleSubmit}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-black py-6 px-10 rounded-[2rem] flex-1 shadow-2xl shadow-indigo-300 transition-all hover:-translate-y-1 active:translate-y-0 text-xl uppercase tracking-widest"
              >
                KONTROL ET
              </button>
              
              <button 
                onClick={() => setHintLevel(prev => Math.min(prev + 1, activePuzzle.hint_system?.length || 0))}
                className="bg-amber-100 hover:bg-amber-200 text-amber-700 px-8 rounded-[2rem] font-black flex flex-col items-center justify-center transition-colors group border-2 border-amber-200/50"
              >
                <Lightbulb size={28} className="group-hover:animate-pulse" />
                <span className="text-[9px] mt-1 uppercase tracking-tighter">İPUCU</span>
              </button>
            </div>

            {hintLevel > 0 && activePuzzle.hint_system && (
              <div className="mt-10 space-y-4">
                 {[...Array(hintLevel)].map((_, i) => (
                   <div key={i} className="bg-amber-50 p-6 rounded-[2rem] border-2 border-amber-100 text-amber-950 text-sm shadow-sm animate-in slide-in-from-top-4 duration-500 font-bold italic leading-relaxed">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-amber-200 text-amber-800 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{i+1}. SEVİYE REHBER</span>
                      </div>
                      "{activePuzzle.hint_system?.[i]?.hint}"
                   </div>
                 ))}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  );

  const renderFinale = () => (
    <div className="max-w-5xl mx-auto py-12 px-4 text-center animate-in zoom-in duration-1000">
      <div className="bg-white rounded-[4rem] shadow-[0_50px_150px_-30px_rgba(0,0,0,0.4)] p-20 border-b-[20px] border-green-500 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <MapIcon className="w-full h-full scale-150 rotate-12" />
        </div>
        
        <div className="relative z-10">
          <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-10 text-green-600 shadow-xl ring-8 ring-green-50 animate-bounce">
             <CheckCircle size={80} />
          </div>
          <h1 className="text-8xl font-pirata text-slate-900 mb-6 tracking-[0.2em] uppercase">ZAFER!</h1>
          <p className="text-4xl text-indigo-600 font-black mb-12 uppercase tracking-[0.4em]">{game.title}</p>
          
          <div className="bg-slate-50/80 backdrop-blur-sm rounded-[3rem] p-12 mb-16 border-2 border-slate-100 shadow-inner">
              <p className="text-3xl text-slate-700 leading-relaxed italic font-light">
                  "{game.finale?.closure_text}"
              </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-8">
              <button
                onClick={onExit}
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 font-black py-6 px-16 rounded-[2rem] transition-all text-xl uppercase tracking-widest border-2 border-slate-200 shadow-xl"
              >
                Panel'e Dön
              </button>
              <button
                onClick={() => {
                  setCurrentSceneIndex(0);
                  setGameState('playing');
                  setInventory([]);
                  setDiscoveredObjects(new Set());
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-black py-6 px-16 rounded-[2rem] shadow-[0_20px_50px_-10px_rgba(79,70,229,0.5)] transition-all hover:scale-105 active:scale-95 text-xl uppercase tracking-widest"
              >
                Yeniden Oyna
              </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Immersive Game Header */}
      {gameState !== 'intro' && gameState !== 'finale' && (
        <header className="bg-white/70 backdrop-blur-2xl border-b border-slate-200 py-6 px-10 sticky top-0 z-50 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white font-pirata text-4xl shadow-xl transform hover:-rotate-6 transition-transform cursor-pointer">E</div>
              <div>
                  <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase">{game.title}</h1>
                  <div className="flex items-center gap-3">
                     <span className="text-[10px] uppercase tracking-widest text-indigo-600 font-black px-2 py-0.5 bg-indigo-50 rounded-full">{game.difficulty} MOD</span>
                     <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                     <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{game.target_grade}</span>
                  </div>
              </div>
          </div>
          
          <div className="flex items-center gap-8">
              <div className="hidden lg:flex items-center gap-2">
                 {game.game_flow.map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center text-xs font-black shadow-sm transition-all duration-500 ${i < currentSceneIndex ? 'bg-emerald-500 border-emerald-500 text-white scale-90 opacity-50' : i === currentSceneIndex ? 'bg-indigo-600 border-indigo-600 text-white shadow-indigo-200 scale-110' : 'bg-white border-slate-200 text-slate-400'}`}
                    >
                      {i < currentSceneIndex ? <CheckCircle size={14} /> : i + 1}
                    </div>
                 ))}
              </div>
              
              <button 
                onClick={onExit}
                className="bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white p-4 rounded-2xl transition-all group shadow-sm border border-rose-100"
              >
                  <X size={24} className="group-hover:rotate-90 transition-transform" />
              </button>
          </div>
        </header>
      )}

      <main className="relative z-10">
        {gameState === 'intro' && renderIntro()}
        {gameState === 'playing' && renderScene()}
        {gameState === 'finale' && renderFinale()}
      </main>

      {renderDiscoveryModal()}
      {renderPuzzleModal()}

      {/* Background Decor (Ethereal Rivendell Vibes) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-100/20 blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
};

export default GameRenderer;
