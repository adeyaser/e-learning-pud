
import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Star, 
  X, 
  Clock, 
  MousePointer2,
  CheckCircle2,
  Sparkles,
  Plus,
  Wand2,
  Save,
  Loader2,
  Trash2,
  LayoutGrid,
  ChevronRight,
  Calculator,
  Hand,
  Trophy as TrophyIcon,
  CircleDot,
  Dices,
  Play,
  Info
} from 'lucide-react';
import { BEAD_COLORS } from '../constants';
import { LearningGame } from '../types';
import { generateGameContent } from '../services/gemini';
import { StorageService } from '../services/storage';

interface Card { id: number; symbol: string; isFlipped: boolean; isMatched: boolean; }
interface SortingItem { id: number; symbol: string; category: string; status?: 'correct' | 'wrong' | 'idle'; }
interface StepItem { step: number; text: string; icon: string; status?: 'done' | 'next' | 'locked'; }
interface CustomGame extends LearningGame { custom_items?: any[]; categories?: string[]; }

const GamesView: React.FC = () => {
  // Load data dari Virtual JSON Storage
  const [gamesList, setGamesList] = useState<CustomGame[]>([]);
  const [activeGame, setActiveGame] = useState<CustomGame | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [timer, setTimer] = useState(0);
  const [moves, setMoves] = useState(0);

  // States Lokal Game
  const [gameCards, setGameCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [beadTarget, setBeadTarget] = useState<number | null>(null);
  const [plSteps, setPlSteps] = useState<StepItem[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [snakeTarget, setSnakeTarget] = useState<number>(0);
  const [snakeCombo, setSnakeCombo] = useState<number[]>([]);

  // Creation State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiTopic, setAiTopic] = useState("");
  const [formData, setFormData] = useState({ title: '', description: '', type: 'memory' as any, min_score: 70, items: [] as any[], categories: [] as string[] });
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const loadedGames = StorageService.getFile<CustomGame[]>('games', []);
    setGamesList(loadedGames);
    try {
      const saved = localStorage.getItem('paud_active_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        setUserRole(parsed.user_type || null);
      }
    } catch (e) {
      setUserRole(null);
    }
  }, []);

  const initGame = (game: CustomGame) => {
    setActiveGame(game);
    setTimer(0);
    setMoves(0);
    setIsFinished(false);

    switch (game.game_type) {
      case 'memory':
        const symbols = game.custom_items && game.custom_items.length > 0 ? game.custom_items : ['🍎', '🍌', '🍇', '🍓', '🍋', '🥝'];
        setGameCards([...symbols, ...symbols].sort(() => Math.random() - 0.5).map((s, i) => ({ id: i, symbol: typeof s === 'string' ? s : (s.symbol || '❓'), isFlipped: false, isMatched: false })));
        setFlippedCards([]);
        break;
      case 'bead_stair':
        setBeadTarget(Math.floor(Math.random() * 10) + 1);
        break;
      case 'practical_life':
        const rawSteps = game.custom_items || [{ step: 1, text: "Mulai", icon: "📍" }];
        const normalized: StepItem[] = rawSteps.sort((a,b) => (a.step||0)-(b.step||0)).map((s, idx) => ({
          step: s.step || (idx + 1),
          text: s.text || "Langkah",
          icon: s.icon || "📍",
          status: (idx === 0 ? 'next' : 'locked') as any
        }));
        setPlSteps(normalized);
        setCurrentStep(normalized[0].step);
        break;
      case 'snake_game':
        setSnakeTarget(10);
        setSnakeCombo([]);
        break;
    }
  };

  const handleAiGenerate = async () => {
    if (!aiTopic) return;
    setIsGenerating(true);
    try {
      const result = await generateGameContent(aiTopic, formData.type);
      if (result) {
        setFormData({ ...formData, title: result.title, description: result.description, items: result.custom_items, categories: result.categories || [] });
      }
    } catch (err) { console.error(err); }
    finally { setIsGenerating(false); }
  };

  const handleSaveGame = (e: React.FormEvent) => {
    e.preventDefault();
    const newGame: CustomGame = {
      game_id: Date.now(),
      game_title: formData.title,
      game_description: formData.description,
      game_type: formData.type,
      image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
      min_score: formData.min_score,
      custom_items: formData.items,
      categories: formData.categories
    };
    
    // Save ke Virtual JSON Storage
    const updated = StorageService.saveToCollection('games', newGame);
    setGamesList(updated);
    
    setShowCreateModal(false);
    setAiTopic("");
  };

  const deleteGame = (id: number) => {
    if (confirm("Hapus game ini dari database JSON?")) {
      const updated = StorageService.deleteFromCollection('games', 'game_id', id);
      setGamesList(updated);
    }
  };

  // Logic Game Handlers (Disederhanakan untuk efisiensi code)
  const handleMemoryClick = (id: number) => {
    if (flippedCards.length === 2 || gameCards[id].isFlipped || gameCards[id].isMatched) return;
    const newCards = [...gameCards];
    newCards[id].isFlipped = true;
    setGameCards(newCards);
    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);
    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [f, s] = newFlipped;
      if (newCards[f].symbol === newCards[s].symbol) {
        setTimeout(() => {
          setGameCards(prev => {
            const matched = prev.map(c => (c.id === f || c.id === s) ? { ...c, isMatched: true } : c);
            if (matched.every(c => c.isMatched)) setIsFinished(true);
            return matched;
          });
          setFlippedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          setGameCards(prev => prev.map(c => (c.id === f || c.id === s) ? { ...c, isFlipped: false } : c));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Modul Game Montessori (games.json)</h1>
          <p className="text-slate-500">Data persistent disimpan dalam simulasi file database.</p>
        </div>
        {userRole !== 'parent' && (
          <button onClick={() => setShowCreateModal(true)} className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:bg-blue-700 transition-all"><Plus size={20} /> Buat Game AI</button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gamesList.map(game => (
          <div key={game.game_id} className="bg-white rounded-[2.5rem] p-4 shadow-sm border border-slate-100 group hover:shadow-2xl transition-all duration-500 relative">
             <button onClick={() => deleteGame(game.game_id)} className="absolute top-6 right-6 z-20 p-2 bg-white/80 backdrop-blur rounded-xl text-red-500 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16}/></button>
             <div className="aspect-video rounded-[2rem] overflow-hidden mb-6 relative bg-slate-100">
                <img src={game.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000" alt="" />
                <div onClick={() => initGame(game)} className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-2xl scale-75 group-hover:scale-100 transition-transform"><Play size={28} fill="currentColor"/></div>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-blue-600 text-[9px] font-black uppercase tracking-widest border border-white">
                  {game.game_type}
                </div>
             </div>
             <div className="px-4 pb-4">
                <h3 className="text-lg font-bold text-slate-800 mb-1 truncate">{game.game_title}</h3>
                <p className="text-xs text-slate-500 mb-6 h-8 line-clamp-2">{game.game_description}</p>
                <button onClick={() => initGame(game)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all">Mulai Bermain</button>
             </div>
          </div>
        ))}
      </div>

      {activeGame && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-md animate-in fade-in duration-500">
          <div className="w-full max-w-5xl bg-white shadow-2xl flex flex-col animate-in zoom-in-95" style={{ height: 'calc(100vh - 4rem)', overflow: 'visible', borderRadius: '1.5rem' }}>
             <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white shrink-0">
                <div className="flex items-center gap-4">
                   <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl"><Gamepad2 size={24} /></div>
                   <div><h2 className="text-xl font-bold text-slate-800">{activeGame.game_title}</h2><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sesi Belajar Aktif</p></div>
                </div>
                <button onClick={() => setActiveGame(null)} className="p-3 bg-slate-100 text-slate-400 rounded-2xl hover:text-red-500 transition-all"><X size={20} /></button>
             </div>

             <div className="flex-1 p-8 overflow-visible flex flex-col items-center justify-center relative" style={{ height: '100%' }}>
                {!isFinished ? (
                   <div className="w-full h-full flex flex-col items-center justify-center">
                        {activeGame.game_type === 'memory' && (
                          <div className="grid grid-cols-3 md:grid-cols-4 gap-4 max-w-2xl w-full">
                            {gameCards.map(card => (
                              <div key={card.id} onClick={() => handleMemoryClick(card.id)} className={`aspect-square relative cursor-pointer transition-all duration-500 [transform-style:preserve-3d] ${card.isFlipped || card.isMatched ? '[transform:rotateY(180deg)]' : ''}`}>
                                <div className="absolute inset-0 bg-blue-600 rounded-[1.5rem] border-4 border-white shadow-lg flex items-center justify-center [backface-visibility:hidden] z-10 text-white opacity-20"><Star size={32} fill="currentColor"/></div>
                                <div className={`absolute inset-0 bg-white rounded-[1.5rem] border-4 border-blue-100 shadow-xl flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden] ${card.isMatched ? 'bg-emerald-50 border-emerald-200 opacity-50' : ''}`}><span className="text-4xl">{card.symbol}</span></div>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeGame.game_type === 'bead_stair' && (
                          <div className="text-center w-full">
                            <h3 className="text-lg font-bold mb-2">Bead Stair — Target: {beadTarget}</h3>
                            <p className="text-sm text-slate-500">Tekan tombol untuk mengacak target atau lihat manik-manik di bawah.</p>
                            <div className="flex gap-2 justify-center mt-4 flex-wrap">
                              {Array.from({ length: 10 }).map((_, i) => {
                                const n = i + 1;
                                return (
                                  <div
                                    key={n}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => setBeadTarget(n)}
                                    onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') setBeadTarget(n); }}
                                    className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-200 ${n <= (beadTarget || 0) ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-500'}`}
                                    aria-label={`Pilih target ${n}`}
                                  >
                                    {n}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="mt-6">
                              <button onClick={() => setBeadTarget(Math.floor(Math.random() * 10) + 1)} className="px-4 py-2 bg-blue-600 text-white rounded-xl">Acak Target</button>
                            </div>
                          </div>
                        )}

                        {activeGame.game_type === 'practical_life' && (
                          <div className="w-full max-w-2xl">
                            <div className="space-y-4">
                              {plSteps.map(step => (
                                <div key={step.step} className={`p-4 rounded-xl border ${step.step === currentStep ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}>
                                  <div className="font-bold">Langkah {step.step}</div>
                                  <div className="text-sm mt-2">{step.text}</div>
                                </div>
                              ))}
                              <div className="flex gap-2 justify-center mt-4">
                                <button onClick={() => {
                                  const idx = plSteps.findIndex(p => p.step === currentStep);
                                  if (idx > 0) setCurrentStep(plSteps[idx - 1].step);
                                }} className="px-4 py-2 bg-slate-100 rounded-xl">Sebelumnya</button>
                                <button onClick={() => {
                                  const idx = plSteps.findIndex(p => p.step === currentStep);
                                  if (idx < plSteps.length - 1) setCurrentStep(plSteps[idx + 1].step);
                                }} className="px-4 py-2 bg-blue-600 text-white rounded-xl">Berikutnya</button>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeGame.game_type === 'snake_game' && (
                          <div className="text-center">
                            <h3 className="text-lg font-bold">Snake Game — Target: {snakeTarget}</h3>
                            <p className="text-sm text-slate-500 mt-2">Kombinasi saat ini: {snakeCombo.length}</p>
                            <div className="mt-4">
                              <button onClick={() => setSnakeCombo(prev => [...prev, Math.floor(Math.random() * 10)])} className="px-4 py-2 bg-blue-600 text-white rounded-xl">Tambah Kombinasi</button>
                            </div>
                          </div>
                        )}
                   </div>
                ) : (
                  <div className="text-center animate-in zoom-in duration-500">
                     <div className="w-24 h-24 bg-amber-100 text-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-6"><TrophyIcon size={48} /></div>
                     <h2 className="text-3xl font-black text-slate-800 mb-2">Luar Biasa!</h2>
                     <p className="text-slate-500 mb-10 text-sm">Kemajuan Anda telah dicatat dalam sistem rapor.</p>
                     <button onClick={() => setActiveGame(null)} className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all">Simpan Hasil Belajar</button>
                  </div>
                )}
             </div>
          </div>
        </div>
      )}

      {/* CREATE MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 flex flex-col max-h-[90vh]">
            <div className="bg-blue-600 p-8 text-white flex justify-between items-center shrink-0">
               <div className="flex items-center gap-4">
                 <div className="p-3 bg-white/20 rounded-2xl"><Wand2 size={24} /></div>
                 <div><h2 className="text-xl font-bold">AI Game Builder</h2><p className="text-blue-100 text-xs">Materi yang dihasilkan akan masuk ke games.json</p></div>
               </div>
               <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-white/10 rounded-full transition-all"><X size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
               <div className="grid grid-cols-4 gap-3">
                  {['memory', 'bead_stair', 'practical_life', 'snake_game'].map(t => (
                    <button key={t} onClick={() => setFormData({...formData, type: t})} className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${formData.type === t ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                       <span className="text-[8px] font-black uppercase text-center leading-tight">{t.replace('_', ' ')}</span>
                    </button>
                  ))}
               </div>
               
               {!isGenerating && formData.items.length === 0 ? (
                 <div className="space-y-4">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Topik Pembelajaran</label>
                    <input type="text" value={aiTopic} onChange={e => setAiTopic(e.target.value)} placeholder="Contoh: Hewan di Laut..." className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-blue-100" />
                    <button onClick={handleAiGenerate} disabled={isGenerating || !aiTopic} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 hover:bg-blue-700 disabled:opacity-50 transition-all">
                      {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles />} Generate Materi dengan AI
                    </button>
                 </div>
               ) : (
                 <form onSubmit={handleSaveGame} className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-xs font-bold text-emerald-700">✨ AI telah menyusun materi untuk game "{formData.title}"</div>
                    <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Judul Game</label><input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-sm font-bold" /></div>
                    <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl hover:bg-emerald-700 transition-all">Simpan ke games.json</button>
                 </form>
               )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamesView;
