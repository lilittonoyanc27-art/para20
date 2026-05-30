import { useState, useEffect } from 'react';
import { Language, GameProgress } from './types';
import { PedroErnestoBubble } from './PedroErnestoBubble';
import { GrammarSection } from './GrammarSection';
import { VerbTreasure } from './VerbTreasure';
import { ParticipioSoup } from './ParticipioSoup';
import { SentenceMaze } from './SentenceMaze';
import { WhatDidTheyDo } from './WhatDidTheyDo';
import { AuxiliaryStars } from './AuxiliaryStars';
import { SentenceBattle } from './SentenceBattle';
import { 
  BookOpen, 
  Sparkles, 
  Award, 
  RotateCcw, 
  Gamepad2, 
  Lock, 
  Layers, 
  Globe2, 
  CheckCircle2, 
  Users 
} from 'lucide-react';

export default function App() {
  // Configured languages: 'am' (Armenian), 'ru' (Russian), 'both' (Dual Armenian & Russian)
  const [language, setLanguage] = useState<Language>('am');
  const [activeTab, setActiveTab] = useState<'lessons' | 'games'>('games');
  const [activeGame, setActiveGame] = useState<number | null>(null);

  // Load progress from localStorage on start (All games unlocked by default)
  const [progress, setProgress] = useState<Record<number, GameProgress>>(() => {
    const saved = localStorage.getItem('pret_perf_games_progress_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Force all levels to be unlocked, retaining high scores and completed states
        for (let i = 1; i <= 5; i++) {
          if (!parsed[i]) {
            parsed[i] = { unlocked: true, highScore: 0, completed: false };
          } else {
            parsed[i].unlocked = true;
          }
        }
        return parsed;
      } catch (e) {
        // Fallback below
      }
    }
    return {
      1: { unlocked: true, highScore: 0, completed: false },
      2: { unlocked: true, highScore: 0, completed: false },
      3: { unlocked: true, highScore: 0, completed: false },
      4: { unlocked: true, highScore: 0, completed: false },
      5: { unlocked: true, highScore: 0, completed: false }
    };
  });

  // Save progress changes
  useEffect(() => {
    localStorage.setItem('pret_perf_games_progress_v2', JSON.stringify(progress));
  }, [progress]);

  const handleGameComplete = (gameId: number, score: number) => {
    setProgress((prev) => {
      const current = prev[gameId];
      const updatedScore = Math.max(current.highScore, score);
      
      const nextProgress = { ...prev };
      nextProgress[gameId] = {
        ...current,
        highScore: updatedScore,
        completed: score >= getPassingScore(gameId)
      };

      // Auto-unlock next game
      const nextGameId = gameId + 1;
      if (nextGameId <= 5 && score >= getPassingScore(gameId)) {
        nextProgress[nextGameId] = {
          ...nextProgress[nextGameId],
          unlocked: true
        };
      }

      return nextProgress;
    });
  };

  const getPassingScore = (gameId: number): number => {
    switch (gameId) {
      case 1: return 60; // Treasure chest opens on 60%+
      case 2: return 75; // Soup pairs correct
      case 3: return 45; // Day activities
      case 4: return 80; // Stars collection
      case 5: return 100; // Sentence battle max
      default: return 50;
    }
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all game high scores and achievements?')) {
      setProgress({
        1: { unlocked: true, highScore: 0, completed: false },
        2: { unlocked: true, highScore: 0, completed: false },
        3: { unlocked: true, highScore: 0, completed: false },
        4: { unlocked: true, highScore: 0, completed: false },
        5: { unlocked: true, highScore: 0, completed: false }
      });
      setActiveGame(null);
    }
  };

  const getGameTitle = (id: number) => {
    switch (id) {
      case 1:
        return {
          am: '1. Բայերի Գանձարանը',
          ru: '1. Сокровища Глаголов',
          es: 'El Tesoro de los Verbos'
        };
      case 2:
        return {
          am: '2. Դերբայական Ապուր',
          ru: '2. Причастный Суп',
          es: 'La Sopa de Participios'
        };
      case 3:
        return {
          am: '3. Ի՞նչ են արել նրանք այսօր',
          ru: '3. Что они сделали сегодня?',
          es: '¿Qué Han Hecho Hoy?'
        };
      case 4:
        return {
          am: '4. Օժանդակ Աստղերի Որս',
          ru: '4. Охота на Звезды',
          es: 'Atrapa las Estrellas Auxiliares'
        };
      case 5:
        return {
          am: '5. Նախադասությունների Մարտ',
          ru: '5. Битва Предложений',
          es: 'La Batalla de las Frases'
        };
      default:
        return { am: '', ru: '', es: '' };
    }
  };

  const getGameDesc = (id: number) => {
    switch (id) {
      case 1:
        return {
          am: 'Բացի՛ր Պեդրոյի սնդուկը՝ ճիշտ խոնարհելով կանոնավոր բայերը։',
          ru: 'Открой кулинарный сундук Педро, спрягая правильные глаголы.'
        };
      case 2:
        return {
          am: 'Միացրո՛ւ ինֆինիտիվները իրենց regular/irregular դերբայներին каթսայում։',
          ru: 'Свяжи инфинитивы с правильными и хитрыми неправильными причастиями.'
        };
      case 3:
        return {
          am: 'Գուշակի՛ր, թե ինչ են արել մեր հերոսներն այսօր՝ ըստ պատկերների։',
          ru: 'Реши по забавным эмодзи-ребусам, как прошел день у Педро и Эрнесто.'
        };
      case 4:
        return {
          am: 'Արագ բռնի՛ր Haber բայի ճիշտ աստղերը տրված դերանունների համար:',
          ru: 'Прокачай реакцию! Лови звезды с нужными формами глагола Haber.'
        };
      case 5:
        return {
          am: 'Որոշի՛ր, թե որ նախադասություններն են ճիշտ և որոնք ունեն սխալներ։',
          ru: 'Сразись за звание знатока! Отличи грамотные фразы от ложных уловок.'
        };
      default:
        return { am: '', ru: '' };
    }
  };

  const currentThemeLabels = {
    heroTitle: language === 'am' ? 'Pretérito Perfecto Խաղեր' : 'Игры Pretérito Perfecto',
    heroSub: {
      am: 'Բացահայտի՛ր իսպաներենի անցյալ ժամանակը Պեդրո դե Ռամիրեսի և Էռնեստո դե Լոպեսի հետ` 5 զվարճալի խաղերի միջոցով։',
      ru: 'Изучай испанское прошедшее время с Педро де Рамирезом и Эрнесто де Лопесом в 5 увлекательных играх.'
    },
    resetBtn: language === 'am' ? 'Զրոյացնել Արդյունքները' : 'Сбросить прогресс',
    tabLessons: language === 'am' ? 'Քերականական Տետր' : 'Учебная тетрадь',
    tabGames: language === 'am' ? '5 Խաղախումբ' : '5 Весёлых игр',
    lockedMsg: language === 'am' ? 'Փակված է' : 'Заблокировано',
    statsLabel: language === 'am' ? 'Բարձրագույն արդյունք՝ ' : 'Рекорд: ',
    startBtn: language === 'am' ? 'Խաղալ (Jugar)' : 'Играть (Jugar)',
    completedBadge: language === 'am' ? 'Ավարտված է' : 'Пройдено',
    langSelectLabel: language === 'am' ? 'Ուսուցման լեզուն՝' : 'Язык обучения:'
  };

  // Launching the selected game dynamically
  const renderGameStage = () => {
    switch (activeGame) {
      case 1:
        return (
          <VerbTreasure
            language={language}
            onGameComplete={(score) => handleGameComplete(1, score)}
            onExit={() => setActiveGame(null)}
          />
        );
      case 2:
        return (
          <ParticipioSoup
            language={language}
            onGameComplete={(score) => handleGameComplete(2, score)}
            onExit={() => setActiveGame(null)}
          />
        );
      case 3:
        return (
          <WhatDidTheyDo
            language={language}
            onGameComplete={(score) => handleGameComplete(3, score)}
            onExit={() => setActiveGame(null)}
          />
        );
      case 4:
        return (
          <AuxiliaryStars
            language={language}
            onGameComplete={(score) => handleGameComplete(4, score)}
            onExit={() => setActiveGame(null)}
          />
        );
      case 5:
        return (
          <SentenceBattle
            language={language}
            onGameComplete={(score) => handleGameComplete(5, score)}
            onExit={() => setActiveGame(null)}
          />
        );
      default:
        return null;
    }
  };

  const getCardBgClass = (id: number, isUnlocked: boolean): string => {
    if (!isUnlocked) return 'bg-white border-slate-200/60 opacity-75';
    switch (id) {
      case 1: return 'bg-gradient-to-br from-orange-400 to-orange-500 text-white shadow-xl shadow-orange-500/10';
      case 2: return 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-xl shadow-indigo-500/10';
      case 3: return 'bg-gradient-to-br from-pink-550 to-pink-650 text-white shadow-xl shadow-pink-500/10 bg-pink-500';
      case 4: return 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-amber-950 shadow-xl shadow-yellow-500/10';
      case 5: return 'bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-xl shadow-sky-500/10';
      default: return 'bg-white text-slate-800';
    }
  };

  const getCardBtnClass = (id: number): string => {
    switch (id) {
      case 1: return 'bg-white text-orange-600 hover:bg-orange-50 hover:scale-105';
      case 2: return 'bg-white text-indigo-600 hover:bg-indigo-50 hover:scale-105';
      case 3: return 'bg-white text-pink-600 hover:bg-pink-50 hover:scale-105';
      case 4: return 'bg-amber-950 text-white hover:bg-black hover:scale-105';
      case 5: return 'bg-white text-sky-600 hover:bg-sky-50 hover:scale-105';
      default: return 'bg-white text-slate-800';
    }
  };

  const getCardIcon = (id: number): string => {
    switch (id) {
      case 1: return '👑';
      case 2: return '🍲';
      case 3: return '🕵️';
      case 4: return '🌟';
      case 5: return '🏹';
      default: return '🎮';
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 flex flex-col antialiased">
      {/* Top Stylish Bar with Controls (Vibrant Palette Theme) */}
      <header className="bg-red-605 bg-red-600 text-white border-b-4 border-yellow-450 border-yellow-400 shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Title Block */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-3xl shadow-inner border-2 border-yellow-400 transform hover:rotate-12 transition-all">
              🇪🇸
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight leading-none uppercase text-white font-sans">
                {currentThemeLabels.heroTitle}
              </h1>
              <p className="text-xs text-red-100 font-bold italic mt-1 font-sans">
                {language === 'am' ? 'Պեդրո դե Ռամիրես և Էռնեստո դե Լոպես' : 'Con Pedro de Ramírez y Ernesto de López'}
              </p>
            </div>
          </div>

          {/* Quick Language Toggle Selector */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-2xl border border-white/20 shadow-inner">
              <Globe2 className="w-4.5 h-4.5 text-yellow-300" />
              <span className="text-xs font-bold text-white font-sans mr-1">
                {currentThemeLabels.langSelectLabel}
              </span>
              <div className="flex gap-1 bg-black/10 p-0.5 rounded-lg">
                {(['am', 'ru', 'both'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2.5 py-1 text-xs font-black rounded-md transition-all cursor-pointer ${
                      language === lang
                        ? 'bg-yellow-400 text-red-950 shadow-md scale-105'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {lang === 'am' ? 'AM' : lang === 'ru' ? 'RU' : 'AM & RU'}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Stats achievements button */}
            <button
              onClick={handleResetProgress}
              className="py-2 px-4 bg-yellow-400 hover:bg-yellow-350 text-red-950 rounded-2xl text-xs font-extrabold font-sans flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-md border-b-2 border-yellow-500"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{currentThemeLabels.resetBtn}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        
        {/* If Game is Launching, Render only Game Console stage */}
        {activeGame !== null ? (
          <div>
            <button
              onClick={() => setActiveGame(null)}
              className="mb-6 py-2.5 px-6 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-2xl transition-all cursor-pointer shadow-md inline-flex items-center gap-2 border-b-4 border-red-800"
            >
              ← {language === 'am' ? 'Վերադառնալ Քարտեզին' : 'Вернуться к играм'}
            </button>
            <div className="animate-fade-in bg-white p-6 rounded-3xl border-4 border-yellow-400 shadow-2xl">
              {renderGameStage()}
            </div>
          </div>
        ) : (
          /* Landing Dashboard & Tabs View */
          <div className="space-y-8">
            
            {/* Illustrated Welcome banner card */}
            <div className="bg-gradient-to-br from-red-650 via-red-605 to-red-750 bg-red-600 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6 border-4 border-yellow-400">
              <div className="absolute top-[-25%] right-[-10%] text-[15rem] leading-none opacity-5 select-none font-mono font-black pointer-events-none">
                HABER
              </div>
              
              {/* Graphic character indicators of our cartoon masters */}
              <div className="flex gap-4">
                {/* Pedro circle preview */}
                <div className="relative w-20 h-20 rounded-full bg-amber-400 border-4 border-yellow-300 shadow-lg flex-shrink-0 flex items-center justify-center text-5xl">
                  👨‍🍳
                </div>
                {/* Ernesto circle preview */}
                <div className="relative w-20 h-20 rounded-full bg-emerald-600 border-4 border-emerald-400 shadow-lg flex-shrink-0 flex items-center justify-center text-5xl">
                  🎓
                </div>
              </div>

              <div className="relative z-10 flex-1 text-center md:text-left">
                <span className="text-xs uppercase font-extrabold tracking-widest text-yellow-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  Pretérito Perfecto Compuesto
                </span>
                <h2 className="text-3xl md:text-4xl font-black font-sans leading-tight mt-3">
                  {language === 'am' ? 'Սովորե՛նք Խաղալով' : 'Учи испанский легко!'}
                </h2>
                <p className="text-sm mt-2 text-red-50 leading-relaxed font-sans max-w-xl">
                  {language === 'am' ? currentThemeLabels.heroSub.am : currentThemeLabels.heroSub.ru}
                </p>
              </div>
            </div>

            {/* Mode Switch Tabs menu (Theoretical Notebook vs Gameboard Grid Map) */}
            <div className="flex bg-red-700/90 p-1.5 rounded-3xl border-2 border-red-950 shadow-md max-w-md mx-auto">
              <button
                onClick={() => setActiveTab('games')}
                id="tab-games-selector"
                className={`flex-1 py-3 text-center rounded-2xl font-black font-sans text-sm tracking-wide cursor-pointer flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'games'
                    ? 'bg-yellow-400 text-red-950 shadow-lg scale-102 border-b-2 border-yellow-500'
                    : 'text-white hover:text-yellow-200 hover:bg-white/10'
                }`}
              >
                <Gamepad2 className="w-4.5 h-4.5" />
                <span>{currentThemeLabels.tabGames}</span>
              </button>
              
              <button
                onClick={() => setActiveTab('lessons')}
                id="tab-lessons-selector"
                className={`flex-1 py-3 text-center rounded-2xl font-black font-sans text-sm tracking-wide cursor-pointer flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'lessons'
                    ? 'bg-yellow-400 text-red-950 shadow-lg scale-102 border-b-2 border-yellow-500'
                    : 'text-white hover:text-yellow-200 hover:bg-white/10'
                }`}
              >
                <BookOpen className="w-4.5 h-4.5" />
                <span>{currentThemeLabels.tabLessons}</span>
              </button>
            </div>

            {/* Display appropriate Screen based on active tab selection */}
            {activeTab === 'lessons' ? (
              <div className="animate-fade-in">
                <GrammarSection language={language} />
              </div>
            ) : (
              /* High-fidelity layout: Left info panel + Right game levels */
              <div className="space-y-6">
                
                {/* Character Speech bubble helper on the Roadmap */}
                <PedroErnestoBubble
                  character="pedro"
                  mood="happy"
                  text={{
                    am: 'Ամիգո՛, խաղերը բացվում են հերթով։ Յուրաքանչյուր խաղ անցնելուց հետո կբացես հաջորդը։ Հավաքի՛ր առավելագույն միավորներ, որպեսզի դառնաս իսպաներենի անցյալ ժամանակի իսկական վարպետ։',
                    ru: 'Каждая следующая игра откроется, как только ты наберешь проходной балл в предыдущей! Пройди все испытания Педро и Эрнесто, чтобы получить золотой сертификат матадора!'
                  }}
                  language={language}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Quick Explanation Panel (From Design HTML) */}
                  <aside className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-xl border-4 border-yellow-400 flex flex-col space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-red-650 rounded-2xl bg-red-600 text-white flex items-center justify-center text-2xl shadow-lg">📖</div>
                      <h2 className="text-xl font-black text-slate-800">¿Cómo se usa?</h2>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-2xl border-2 border-blue-100">
                      <p className="text-blue-900 font-bold mb-2 text-xs uppercase tracking-wider">
                        {language === 'am' ? 'Էռնեստոյի Բանաձևը՝' : 'Fórmula de Ernesto:'}
                      </p>
                      <div className="text-center space-y-1">
                        <div className="bg-white p-2.5 rounded-lg font-mono text-xs font-black shadow-xs border border-blue-200 text-blue-950 uppercase">
                          AUXILIAR (HABER)
                        </div>
                        <div className="text-2xl font-black text-blue-500">+</div>
                        <div className="bg-white p-2.5 rounded-lg font-mono text-xs font-black shadow-xs border border-blue-200 text-blue-950 uppercase">
                          PARTICIPIO (-ado / -ido)
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <p className="font-extrabold text-slate-500 px-1 mb-1">
                        {language === 'am' ? 'Haber Խոնարհումը՝' : 'Conjugación Haber:'}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="font-bold text-red-600">Yo</span>
                          <span className="font-black text-slate-900 text-sm">he</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="font-bold text-red-600">Tú</span>
                          <span className="font-black text-slate-900 text-sm">has</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="font-bold text-red-600">Él/Ella/Usted</span>
                          <span className="font-black text-slate-900 text-sm">ha</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="font-bold text-red-600">Nosotros</span>
                          <span className="font-black text-slate-900 text-sm">hemos</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="font-bold text-red-600">Vosotros</span>
                          <span className="font-black text-slate-900 text-sm">habéis</span>
                        </div>
                        <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                          <span className="font-bold text-red-600">Ellos/Ellas/Ustedes</span>
                          <span className="font-black text-slate-900 text-sm">han</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t-2 border-dashed border-gray-200 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-400 border-2 border-amber-300 shadow flex items-center justify-center text-xl">👨‍🍳</div>
                      <div className="text-[11px] leading-tight text-gray-600">
                        {language === 'am' ? (
                          <>«Մի՛ մոռացիր անկանոն դերբայներն ինչպես <b>Hecho</b> կամ <b>Dicho</b>։»<br /><span className="font-bold text-gray-800">— Պեդրո դե Ռամիրես</span></>
                        ) : (
                          <>«¡Recuerda los irregulares como <b>Hecho</b> o <b>Dicho</b>!»<br /><span className="font-bold text-gray-800">— Pedro de Ramírez</span></>
                        )}
                      </div>
                    </div>
                  </aside>

                  {/* Right Column: Adventure map Grid of 5 levels */}
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4, 5].map((i) => {
                      const gameProg = progress[i] || { unlocked: false, highScore: 0, completed: false };
                      const titles = getGameTitle(i);
                      const descs = getGameDesc(i);
                      
                      const isUnlocked = gameProg.unlocked;
                      const isCompleted = gameProg.completed;
                      const isGoldText = isUnlocked && i === 4;

                      return (
                        <div
                          key={i}
                          className={`rounded-3xl border-2 p-6 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                            isUnlocked 
                              ? `${getCardBgClass(i, isUnlocked)} border-transparent hover:scale-102 hover:shadow-2xl` 
                              : `${getCardBgClass(i, isUnlocked)} border-slate-200/50`
                          }`}
                        >
                          {/* Background numeric marker */}
                          <div className={`absolute right-4 top-4 text-7xl font-black font-mono select-none ${isUnlocked ? 'text-black/10' : 'text-slate-200/50'}`}>
                            0{i}
                          </div>

                          {/* Top layout */}
                          <div className="space-y-3 relative z-10">
                            {/* Status Badge */}
                            <div className="flex justify-between items-center">
                              {isUnlocked ? (
                                isCompleted ? (
                                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border flex items-center gap-1 ${
                                    isGoldText 
                                      ? 'bg-amber-950 text-white border-amber-900' 
                                      : 'bg-white/20 text-white border-white/30'
                                  }`}>
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    {currentThemeLabels.completedBadge}
                                  </span>
                                ) : (
                                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                                    isGoldText
                                      ? 'bg-amber-950 text-white border-amber-900'
                                      : 'bg-yellow-400 text-red-950 border-yellow-500'
                                  }`}>
                                    {language === 'am' ? 'Ակտիվ' : 'Активно'}
                                  </span>
                                )
                              ) : (
                                <span className="bg-slate-200 text-slate-400 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border border-slate-300 flex items-center gap-1">
                                  <Lock className="w-3 h-3" />
                                  {currentThemeLabels.lockedMsg}
                                </span>
                              )}

                              {/* Stars high scores output */}
                              {isUnlocked && gameProg.highScore > 0 && (
                                <span className={`text-xs font-mono font-bold px-2 py-1 rounded-lg border ${
                                  isGoldText 
                                    ? 'text-amber-950 bg-white/40 border-amber-600'
                                    : 'text-white bg-white/20 border-white/20'
                                }`}>
                                  ⭐ {gameProg.highScore}p
                                </span>
                              )}
                            </div>

                            {/* Titles of Spain with matching emojis */}
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-3xl filter drop-shadow-sm">{getCardIcon(i)}</span>
                                <div className={`text-xs font-black font-mono uppercase tracking-wider ${
                                  isUnlocked ? (isGoldText ? 'text-amber-900' : 'text-white/80') : 'text-slate-400'
                                }`}>
                                  {titles.es}
                                </div>
                              </div>
                              <h3 className={`text-lg font-black tracking-tight font-sans mt-1.5 ${
                                isUnlocked ? (isGoldText ? 'text-amber-950' : 'text-white') : 'text-slate-700'
                              }`}>
                                {language === 'am' ? titles.am : titles.ru}
                              </h3>
                            </div>

                            {/* Short descriptions */}
                            <p className={`text-xs leading-relaxed font-sans max-w-xs pr-10 ${
                              isUnlocked ? (isGoldText ? 'text-amber-900' : 'text-white/95') : 'text-slate-500'
                            }`}>
                              {language === 'am' ? descs.am : descs.ru}
                            </p>
                          </div>

                          {/* Action launcher triggers */}
                          <div className={`mt-6 pt-4 border-t relative z-10 ${isUnlocked ? (isGoldText ? 'border-amber-900/15' : 'border-white/10') : 'border-slate-200'}`}>
                            {isUnlocked ? (
                              <button
                                id={`play-btn-${i}`}
                                onClick={() => setActiveGame(i)}
                                className={`w-full py-3 ${getCardBtnClass(i)} active:scale-95 text-slate-900 font-extrabold text-xs rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md uppercase tracking-wider`}
                              >
                                <Gamepad2 className="w-4 h-4 text-inherit" />
                                <span>{currentThemeLabels.startBtn}</span>
                              </button>
                            ) : (
                              <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5 py-2 select-none font-sans">
                                <Lock className="w-3.5 h-3.5 text-slate-350" />
                                <span>
                                  {language === 'am' 
                                    ? `Անհրաժեշտ է անցնել Խաղ ${i - 1}-ը` 
                                    : `Нужно набрать балл в игре ${i - 1}`}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>

                {/* Foot certificate invitation bar */}
                <div className="bg-white rounded-3xl p-6 border-4 border-yellow-400 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Award className="w-12 h-12 text-red-650 text-red-600" />
                    <div>
                      <h4 className="font-extrabold text-slate-950 font-sans text-base">
                        {language === 'am' ? 'Իսպանախոս Մատադոր' : 'Испаноязычный Матадор'}
                      </h4>
                      <p className="text-xs text-slate-500 font-sans">
                        {language === 'am' ? 'Անցի՛ր բոլոր 6 խաղերը սերտիֆիկատ ստանալու համար' : 'Пройди все 6 игр, чтобы стать сертифицированным знатоком'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1.5 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <span
                        key={i}
                        className={`w-4 h-4 rounded-full inline-block border ${
                          progress[i]?.completed 
                            ? 'bg-red-600 border-red-700 shadow-md animate-pulse' 
                            : 'bg-slate-200 border-slate-300'
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        )}
      </main>

      {/* Humble Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-950 font-sans mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span>🇦🇲</span>
            <span>➔</span>
            <span>🇪🇸</span>
            <span className="font-semibold text-slate-300">
              Pedro de Ramirez & Ernesto de Lopez Study Platform
            </span>
          </div>
          <p>© 2026. Made with ❤️ for learning Spanish past tense Pretérito Perfecto.</p>
        </div>
      </footer>
    </div>
  );
}
