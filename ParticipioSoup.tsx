import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { participlePairs } from './data';
import { PedroErnestoBubble } from './PedroErnestoBubble';

interface ParticipioSoupProps {
  language: Language;
  onGameComplete: (score: number) => void;
  onExit: () => void;
}

export const ParticipioSoup: React.FC<ParticipioSoupProps> = ({
  language,
  onGameComplete,
  onExit
}) => {
  const [selectedInfinitive, setSelectedInfinitive] = useState<string | null>(null);
  const [selectedParticiple, setSelectedParticiple] = useState<string | null>(null);
  
  const [solvedInfinitives, setSolvedInfinitives] = useState<string[]>([]);
  const [solvedParticiples, setSolvedParticiples] = useState<string[]>([]);
  
  const [score, setScore] = useState<number>(0);
  const [shuffledInfinitives, setShuffledInfinitives] = useState<typeof participlePairs>([]);
  const [shuffledParticiples, setShuffledParticiples] = useState<typeof participlePairs>([]);
  
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  // Initialize and shuffle options
  useEffect(() => {
    if (isStarted) {
      // Choose 7 random verbs from our 14 to keep it fresh and responsive!
      const subset = [...participlePairs].sort(() => 0.5 - Math.random()).slice(0, 7);
      
      const infs = [...subset].sort(() => 0.5 - Math.random());
      const parts = [...subset].sort(() => 0.5 - Math.random());
      
      setShuffledInfinitives(infs);
      setShuffledParticiples(parts);
      setSolvedInfinitives([]);
      setSolvedParticiples([]);
      setScore(0);
      setIsGameOver(false);
      setFeedback(null);
    }
  }, [isStarted]);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleInfinitiveClick = (infinitive: string) => {
    if (solvedInfinitives.includes(infinitive)) return;
    setSelectedInfinitive(infinitive);
    checkMatch(infinitive, selectedParticiple);
  };

  const handleParticipleClick = (participle: string) => {
    if (solvedParticiples.includes(participle)) return;
    setSelectedParticiple(participle);
    checkMatch(selectedInfinitive, participle);
  };

  const checkMatch = (infinitive: string | null, participle: string | null) => {
    if (!infinitive || !participle) return;

    // Find if this pair is correct
    const correctPair = participlePairs.find(
      (p) => p.infinitive === infinitive && p.participle === participle
    );

    if (correctPair) {
      // It is a match!
      setSolvedInfinitives((prev) => [...prev, infinitive]);
      setSolvedParticiples((prev) => [...prev, participle]);
      setScore((prev) => prev + 15);
      
      const congrats = isCorrectFeedback(correctPair.isIrregular);
      setFeedback({ isCorrect: true, text: congrats });

      // Check if all levels completed
      if (solvedInfinitives.length + 1 === shuffledInfinitives.length) {
        setTimeout(() => {
          setIsGameOver(true);
          onGameComplete(score + 15);
        }, 1200);
      }
    } else {
      // Missed match
      setFeedback({
        isCorrect: false,
        text: language === 'am' ? 'Ա՜խ, սխալ զույգ է։ Փորձիր նորից:' : 'Ох, не совпало! Попробуй другую пару.'
      });
    }

    // Reset selection pointers
    setSelectedInfinitive(null);
    setSelectedParticiple(null);

    // Timeout-based clear of feedback banner
    setTimeout(() => {
      setFeedback(null);
    }, 2500);
  };

  const isCorrectFeedback = (isIrregular: boolean) => {
    if (language === 'am') {
      return isIrregular 
        ? 'Հրաշալի՜ է! Անկանոն բայի բարդ դերբայը ճիշտ միացրեցիր։' 
        : 'Ապրե՛ս: Կանոնավոր բայը հեշտությամբ գտար (-ado/-ido)։';
    } else {
      return isIrregular
        ? 'Отлично! Ты верно нашел сложную неправильную форму!'
        : 'Молодец! Ты легко сопоставил правильный глагол на (-ado/-ido).';
    }
  };

  const currentLabels = {
    exit: language === 'am' ? 'Ելք' : 'Выход',
    playAgain: language === 'am' ? 'Խաղալ կրկին' : 'Играть снова',
    matchingSuccess: language === 'am' ? 'Բոլոր բայերը ճիշտ միացվեցին' : 'Все глаголы сопоставлены!',
    soupInstructions: language === 'am' 
      ? 'Միացրու ձախ սյունակի ինֆինիտիվը (բայական սկզբնաձև) աջ սյունակի ճիշտ դերբայի (Participio) հետ։' 
      : 'Соедини инфинитив глагола в левом столбце с его правильным причастием (Participio) в правом столбце.',
    infLabel: language === 'am' ? 'Ինֆինիտիվ (Անորոշ)' : 'Инфинитив',
    partLabel: language === 'am' ? 'Participio (Դերբայ)' : 'Participio'
  };

  if (!isStarted) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <div className="text-6xl animate-pulse">🍜🍲🥕</div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4 font-sans">
          {language === 'am' ? 'Խաղ 2. Դերբայական Ապուր' : 'Игра 2: Причастный суп'}
        </h2>
        
        <PedroErnestoBubble
          character="pedro"
          mood="happy"
          text={{
            am: 'Բարե՛ւ, ամիգո: Այսօր ես եփում եմ իմ հայտնի քերականական ապուրը: Բայց բառերն այնտեղ խառնվել են։ Օգնի՛ր ինձ միացնել բայերն իրենց ճիշտ դերբայներին (Participio), որպեսզի ապուրն անուշահամ ստացվի։',
            ru: 'Привет, амиго! Сегодня я варю свой фирменный грамматический бульон. Но глаголы в нем перемешались! Помоги мне сопоставить инфинитивы с их правильными формами причастий (Participio), чтобы суп удался!'
          }}
          language={language}
        />

        <div className="mt-8 flex gap-4 justify-center">
          <button
            id="start-game-2"
            onClick={handleStart}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all duration-200 cursor-pointer"
          >
            {language === 'am' ? 'Կաթսան դնել վառարանին' : 'Поставить кастрюлю'}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {currentLabels.exit}
          </button>
        </div>
      </div>
    );
  }

  if (isGameOver) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-6">🏆🍲🥇</div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2 font-sans">
          {currentLabels.matchingSuccess}
        </h3>
        <p className="text-slate-500 mb-6 font-sans">
          {language === 'am' ? `Հավաքեցիր ${score} միավոր:` : `Вы заработали ${score} очков.`}
        </p>

        <div className="mb-6">
          <PedroErnestoBubble
            character="pedro"
            mood="cheering"
            text={{
              am: 'Հրաշալի՜ է: Ապուրը պատրաստ է, հոտը տարածվել է ամբողջ Մադրիդով ու Երևանով: Դու կատարյալ տիրապետում ես դերբայների կանոնավոր ու անկանոն ձևերին:',
              ru: 'Аромат великолепный! Суп готов, его запах разносится по всему Мадриду и Еревану! Ты безупречно владеешь правильными и неправильными формами причастий.'
            }}
            language={language}
          />
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {currentLabels.playAgain}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {currentLabels.exit}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-100 max-w-3xl mx-auto">
      {/* Description */}
      <p className="text-xs text-slate-500 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-150 font-sans">
        💡 {currentLabels.soupInstructions}
      </p>

      {/* Dynamic Feedback Screen */}
      <div className="min-h-12 flex justify-center items-center mb-4 transition-all">
        {feedback && (
          <div
            className={`px-4 py-2 rounded-xl text-sm font-semibold text-center border font-sans ${
              feedback.isCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>

      {/* Columns Grid */}
      <div className="grid grid-cols-2 gap-8 mb-6">
        {/* Infinitives Column */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono text-center">
            {currentLabels.infLabel}
          </h4>
          {shuffledInfinitives.map((item) => {
            const isSolved = solvedInfinitives.includes(item.infinitive);
            const isSelected = selectedInfinitive === item.infinitive;

            let buttonClass = 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300';
            if (isSolved) {
              buttonClass = 'bg-emerald-100 text-emerald-700 border-emerald-300 pointer-events-none line-through';
            } else if (isSelected) {
              buttonClass = 'bg-amber-100 text-amber-800 border-amber-400 ring-2 ring-amber-400/20';
            }

            return (
              <button
                key={item.id}
                onClick={() => handleInfinitiveClick(item.infinitive)}
                className={`w-full py-3 px-4 rounded-xl border text-center font-bold tracking-wide transition-all font-mono cursor-pointer flex flex-col justify-center items-center ${buttonClass}`}
                disabled={isSolved}
              >
                <span>{item.infinitive}</span>
                <span className="text-[10px] text-slate-400 normal-case font-sans font-medium mt-0.5">
                  ({language === 'am' ? item.translation.am : item.translation.ru})
                </span>
                {item.isIrregular && !isSolved && (
                  <span className="text-[9px] bg-red-100 text-red-700 px-1.5 rounded-sm mt-1 uppercase font-sans">
                    {language === 'am' ? 'Անկանոն' : 'Неправ.'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Participles Column */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono text-center">
            {currentLabels.partLabel}
          </h4>
          {shuffledParticiples.map((item) => {
            const isSolved = solvedParticiples.includes(item.participle);
            const isSelected = selectedParticiple === item.participle;

            let buttonClass = 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300';
            if (isSolved) {
              buttonClass = 'bg-emerald-100 text-emerald-700 border-emerald-300 pointer-events-none line-through';
            } else if (isSelected) {
              buttonClass = 'bg-amber-100 text-amber-800 border-amber-400 ring-2 ring-amber-400/20';
            }

            return (
              <button
                key={item.id}
                onClick={() => handleParticipleClick(item.participle)}
                className={`w-full py-3 px-4 rounded-xl border text-center font-bold tracking-wide transition-all font-mono cursor-pointer flex flex-col justify-center items-center h-16 ${buttonClass}`}
                disabled={isSolved}
              >
                <span className="text-lg text-emerald-700 font-extrabold">{item.participle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Score and Character advice */}
      <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
        <div className="font-mono text-sm text-slate-600">
          {language === 'am' ? 'Հավաքված զույգեր՝ ' : 'Собрано пар: '}
          <span className="font-bold text-slate-800 text-base">{solvedInfinitives.length}/{shuffledInfinitives.length}</span>
        </div>
        <div className="font-mono text-sm text-slate-600">
          {language === 'am' ? 'Կաթսայի ջերմաստիճանը՝ ' : 'Прогрев супа: '}
          <span className="font-bold text-emerald-600 text-base">{solvedInfinitives.length * 15}°C</span>
        </div>
      </div>
    </div>
  );
};
