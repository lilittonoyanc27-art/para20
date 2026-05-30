import React, { useState, useEffect, useRef } from 'react';
import { Language } from './types';
import { pronounAuxRelations } from './data';
import { PedroErnestoBubble } from './PedroErnestoBubble';

interface AuxiliaryStarsProps {
  language: Language;
  onGameComplete: (score: number) => void;
  onExit: () => void;
}

export const AuxiliaryStars: React.FC<AuxiliaryStarsProps> = ({
  language,
  onGameComplete,
  onExit
}) => {
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [currentPrompt, setCurrentPrompt] = useState<{ pronoun: string; correct: string } | null>(null);
  const [round, setRound] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(8); // 8 seconds per star!
  const [selectedAux, setSelectedAux] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalRounds = 10;
  const auxiliaries = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];

  useEffect(() => {
    if (isStarted && !isGameOver) {
      nextRound();
    }
    return () => stopTimer();
  }, [isStarted]);

  const startTimer = () => {
    stopTimer();
    setTimeLeft(8);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopTimer();
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const nextRound = () => {
    if (round >= totalRounds) {
      setIsGameOver(true);
      onGameComplete(score);
      return;
    }

    const randomRelation = pronounAuxRelations[Math.floor(Math.random() * pronounAuxRelations.length)];
    setCurrentPrompt(randomRelation);
    setSelectedAux(null);
    setIsCorrect(null);
    setRound((r) => r + 1);
    startTimer();
  };

  const handleTimeout = () => {
    setSelectedAux('TIMEOUT');
    setIsCorrect(false);
    // Timeout subtracts 5 points
    setScore((s) => Math.max(0, s - 5));
  };

  const handleAuxSelect = (aux: string) => {
    if (selectedAux !== null) return;
    stopTimer();
    setSelectedAux(aux);

    const correct = aux === currentPrompt?.correct;
    setIsCorrect(correct);

    if (correct) {
      // Points based on speed!
      const speedBonus = timeLeft * 2;
      setScore((s) => s + 10 + speedBonus);
    } else {
      setScore((s) => Math.max(0, s - 5));
    }
  };

  const handleRestart = () => {
    setScore(0);
    setRound(1);
    setIsGameOver(false);
    setSelectedAux(null);
    setIsCorrect(null);
    const randomRelation = pronounAuxRelations[Math.floor(Math.random() * pronounAuxRelations.length)];
    setCurrentPrompt(randomRelation);
    setIsStarted(true);
    startTimer();
  };

  const nextStep = () => {
    nextRound();
  };

  const labels = {
    exit: language === 'am' ? 'Ելք' : 'Выход',
    start: language === 'am' ? 'Մեկնարկել հրթիռը' : 'Запустить ракету',
    stars: language === 'am' ? 'Աստղեր' : 'Звезды',
    time: language === 'am' ? 'Ժամանակ' : 'Время',
    round: language === 'am' ? 'Փուլ' : 'Раунд',
    next: language === 'am' ? 'Հաջորդը' : 'Далее',
    playAgain: language === 'am' ? 'Խաղալ կրկին' : 'Играть снова',
    successTitle: language === 'am' ? 'Տիեզերական աստղերը հավաքված են' : 'Космические звезды собраны!',
    failureTitle: language === 'am' ? 'Հրթիռը վայրէջք կատարեց' : 'Ракета вернулась на Землю',
    cosmicWarning: language === 'am' 
      ? 'Ժամանակը սպառվեց։ Օժանդակ աստղը թռավ տիեզերք:' 
      : 'Время истекло! Вспомогательная звезда улетела в космос!'
  };

  if (!isStarted) {
    return (
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white max-w-2xl mx-auto text-center border-4 border-indigo-500 shadow-xl shadow-indigo-950/50">
        <div className="mb-6 flex justify-center">
          <div className="text-6xl animate-pulse">🚀🌟👽</div>
        </div>
        <h2 className="text-2xl font-bold font-mono text-indigo-400 mb-4 uppercase tracking-wider">
          {language === 'am' ? 'Խաղ 5. Օժանդակ Աստղերի Որս' : 'Игра 5: Охота на вспомогательные звезды'}
        </h2>
        
        <PedroErnestoBubble
          character="ernesto"
          mood="surprised"
          text={{
            am: 'Ողջո՜ւյն, տիեզերական ճամփորդ։ Մեր Haber բայի ձևերը վերածվել են փայլուն տիեզերական աստղերի։ Երբ տեսնես դերանունը (Pronoun), արագ բռնի՛ր դրան համապատասխան օժանդակ աստղը։ Արագ պատասխանները կտան հավելյալ միավորներ, բայց զգույշ եղի՛ր՝ ժամանակը սպառվում է արագ։',
            ru: 'Привет, космический путешественник! Наши формы глагола Haber превратились в сверкающие звезды в небе. Как только на экране появится местоимение, быстро поймай звезду с подходящим кусочком глагола! Чем быстрее кликнешь — тем выше бонус!'
          }}
          language={language}
        />

        <div className="mt-8 flex gap-4 justify-center">
          <button
            id="start-game-5"
            onClick={() => setIsStarted(true)}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold font-mono rounded-2xl shadow-lg shadow-indigo-500/30 transition-all duration-200 uppercase tracking-widest cursor-pointer"
          >
            {labels.start}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {labels.exit}
          </button>
        </div>
      </div>
    );
  }

  if (isGameOver) {
    const won = score >= 80;
    return (
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white max-w-2xl mx-auto text-center border-4 border-indigo-500 shadow-xl">
        <div className="text-6xl mb-6">{won ? '👑🌌💫' : '☄️🛰️💥'}</div>
        <h3 className="text-2xl font-bold text-indigo-400 mb-2 font-mono uppercase tracking-wider">
          {won ? labels.successTitle : labels.failureTitle}
        </h3>
        <p className="text-slate-400 mb-6 font-mono">
          {language === 'am' ? `Հավաքեցիր ${score} տիեզերական միավոր:` : `Вы набрали ${score} космических очков.`}
        </p>

        <div className="mb-6">
          <PedroErnestoBubble
            character="ernesto"
            mood={won ? 'cheering' : 'sad'}
            text={
              won
                ? {
                    am: 'Հրաշալի՜ է տիեզերագնաց: Դուք բռնեցիք բոլոր աստղերը և լիցքավորեցիք մեր գիտելիքների հրթիռը։ Haber բայի խոնարհումը քեզ համար արդեն խաղփուլ է։',
                    ru: 'Фантастика, космонавт! Ты поймал все пролетающие кометы и заправил бак нашей ракеты. Спряжение Haber теперь отскакивает у тебя от зубов!'
                  }
                : {
                    am: 'Օ՜հ, տիեզերական փոթորիկը խանգարեց։ Բայց ոչինչ, մարզվի՛ր և նորից փորձիր, մենք կհասնենք աստղերին։',
                    ru: 'Ой, космические помехи сбили траекторию! Ничего, давай потренируемся и полетим к звездам заново!'
                  }
            }
            language={language}
          />
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-bold rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {labels.playAgain}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {labels.exit}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 rounded-3xl p-5 sm:p-6 text-white max-w-2xl mx-auto border-2 border-indigo-600/60 shadow-xl">
      {/* HUD Bar */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-indigo-950 font-mono text-xs sm:text-sm">
        <div className="bg-slate-900 border border-indigo-950 px-3 py-1.5 rounded-xl text-slate-400">
          {labels.round}: <span className="font-bold text-indigo-400">{round}/{totalRounds}</span>
        </div>
        <div className="bg-indigo-950 text-indigo-300 px-3 py-1.5 rounded-xl border border-indigo-800/40">
          🌟 {labels.stars}: <span className="font-bold">{score} pt</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">{labels.time}:</span>
          <div className="relative w-20 bg-slate-800 h-6.5 rounded-full overflow-hidden border border-indigo-950 flex items-center justify-center">
            <div
              className={`absolute left-0 top-0 h-full transition-all duration-1000 ${
                timeLeft > 4 ? 'bg-indigo-600' : 'bg-red-600'
              }`}
              style={{ width: `${(timeLeft / 8) * 100}%` }}
            ></div>
            <span className="absolute z-10 text-xs font-bold font-mono">{timeLeft}s</span>
          </div>
        </div>
      </div>

      {/* Target Pronoun Card */}
      {currentPrompt && (
        <div className="mb-6 text-center py-6 bg-gradient-to-tr from-indigo-950/40 via-slate-900 to-indigo-950/10 rounded-2xl border border-indigo-500/20 shadow-inner">
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400/80 font-mono">
            {language === 'am' ? 'Կապի՛ր դերանունը դերբային` ' : 'Подбери форму Haber к местоимению: '}
          </span>
          <div className="text-4xl sm:text-5xl font-extrabold font-mono tracking-widest text-white mt-1 uppercase text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-indigo-200 to-amber-200">
            {currentPrompt.pronoun}
          </div>
        </div>
      )}

      {/* Glowing Star Choices */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-6">
        {auxiliaries.map((aux) => {
          const isSelected = selectedAux === aux;
          const isCorrectStar = aux === currentPrompt?.correct;

          let cardClass = 'bg-slate-900/40 hover:bg-slate-900 border-indigo-950 text-slate-200 hover:border-indigo-500/50';
          if (selectedAux !== null) {
            if (isCorrectStar) {
              cardClass = 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-500/30 scale-105';
            } else if (isSelected) {
              cardClass = 'bg-red-600 border-red-400 text-white shadow-lg shadow-red-500/30 scale-95 opacity-80';
            } else {
              cardClass = 'bg-slate-950 border-slate-900 text-slate-600 opacity-30';
            }
          }

          return (
            <button
              key={aux}
              onClick={() => handleAuxSelect(aux)}
              className={`py-4 rounded-2xl border text-center font-bold font-mono transition-all duration-150 cursor-pointer flex flex-col justify-center items-center relative gap-1 select-none overflow-hidden ${cardClass}`}
              disabled={selectedAux !== null}
            >
              <div className="text-xl tracking-wider">{aux}</div>
              <span className="text-[9px] uppercase tracking-widest text-indigo-300 opacity-60">
                {aux === 'he' ? 'Haber (1)' : aux === 'has' ? 'Haber (2)' : aux === 'ha' ? 'Haber (3)' : aux === 'hemos' ? 'Haber (4)' : aux === 'habéis' ? 'Haber (5)' : 'Haber (6)'}
              </span>
              {/* Star emoji decoration inside buttons */}
              <div className="absolute top-1 right-2 text-xs opacity-20">⭐</div>
            </button>
          );
        })}
      </div>

      {/* Feedback & Navigation trigger */}
      {selectedAux !== null && (
        <div className="space-y-4 animate-fade-in text-slate-800">
          {selectedAux === 'TIMEOUT' ? (
            <div className="p-3 bg-red-950/50 border border-red-900/60 rounded-xl text-xs text-red-200 text-center font-sans tracking-wide">
              {labels.cosmicWarning}
            </div>
          ) : (
            <PedroErnestoBubble
              character="ernesto"
              mood={isCorrect ? 'happy' : 'sad'}
              text={
                isCorrect
                  ? {
                      am: `Ճիշտ է։ «${currentPrompt?.pronoun}»-ի հետ զուգորդվում է «${currentPrompt?.correct}»-ը։`,
                      ru: `Отлично! С местоимением «${currentPrompt?.pronoun}» сочетается только «${currentPrompt?.correct}».`
                    }
                  : {
                      am: `Ա՜խ, սխալ է։ «${currentPrompt?.pronoun}»-ի հետ ճիշտ ձևն էր՝ «${currentPrompt?.correct}»։`,
                      ru: `Увы, мимо! С «${currentPrompt?.pronoun}» используется глагол «${currentPrompt?.correct}».`
                    }
              }
              language={language}
            />
          )}

          <div className="text-right">
            <button
              onClick={nextStep}
              className="px-6 py-2.5 bg-indigo-600 text-white font-mono font-bold text-xs rounded-xl hover:bg-indigo-500 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              {labels.next} ➔
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
