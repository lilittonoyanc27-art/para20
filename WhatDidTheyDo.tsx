import React, { useState } from 'react';
import { Language, GameState } from './types';
import { activityQuestions } from './data';
import { PedroErnestoBubble } from './PedroErnestoBubble';

interface WhatDidTheyDoProps {
  language: Language;
  onGameComplete: (score: number) => void;
  onExit: () => void;
}

export const WhatDidTheyDo: React.FC<WhatDidTheyDoProps> = ({
  language,
  onGameComplete,
  onExit
}) => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    currentQuestionIndex: 0,
    isGameOver: false,
    isStarted: false,
    lives: 3
  });

  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const currentQuestion = activityQuestions[gameState.currentQuestionIndex];

  const handleStart = () => {
    setGameState({
      score: 0,
      currentQuestionIndex: 0,
      isGameOver: false,
      isStarted: true,
      lives: 3
    });
    setSelectedOpt(null);
    setIsCorrect(null);
  };

  const handleOptionClick = (option: string) => {
    if (selectedOpt !== null) return; // Prevent multiple clicks

    setSelectedOpt(option);
    const correct = option === currentQuestion.correctOption;
    setIsCorrect(correct);

    if (correct) {
      setGameState((prev) => ({
        ...prev,
        score: prev.score + 15
      }));
    } else {
      setGameState((prev) => ({
        ...prev,
        lives: prev.lives - 1
      }));
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setIsCorrect(null);

    const isLast = gameState.currentQuestionIndex === activityQuestions.length - 1;
    const isOutOfLives = gameState.lives <= (isCorrect ? 0 : 1);

    if (isLast || isOutOfLives || gameState.lives <= 0) {
      setGameState((prev) => ({ ...prev, isGameOver: true }));
      onGameComplete(gameState.score + (isCorrect ? 15 : 0));
    } else {
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
    }
  };

  const labels = {
    exit: language === 'am' ? 'Ելք' : 'Выход',
    start: language === 'am' ? 'Իմացի՛ր նրանց օրակարգը' : 'Узнать их планы',
    title: language === 'am' ? 'Խաղ 4. Ի՞նչ են արել նրանք այսօր' : 'Игра 4: Что они сделали сегодня?',
    live: language === 'am' ? 'Կյանքեր' : 'Попытки',
    score: language === 'am' ? 'Միավորներ' : 'Счет',
    log: language === 'am' ? 'Օրագիր' : 'Дневник',
    correctBadge: language === 'am' ? 'Կեցցե՛ս' : 'Верно',
    incorrectBadge: language === 'am' ? 'Սխալ է' : 'Ошибочка',
    next: language === 'am' ? 'Հաջորդը' : 'Далее',
    playAgain: language === 'am' ? 'Խաղալ կրկին' : 'Играть снова',
    successTitle: language === 'am' ? 'Դուք վերծանեցիք նրանց օրագիրը' : 'Вы расшифровали дневники!',
    failureTitle: language === 'am' ? 'Օրագիրը չընթերցվեց' : 'Дневник остался загадкой'
  };

  if (!gameState.isStarted) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <div className="text-6xl animate-bounce font-mono">📅🕵️‍♂️🔍</div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4 font-sans">
          {labels.title}
        </h2>
        
        <PedroErnestoBubble
          character="pedro"
          mood="happy"
          text={{
            am: 'Է՜յ, ընկե՛ր: Մենք Էռնեստոյի հետ ամեն օր օրագիր ենք գրում։ Բայց մեր գրառումները ծածկագրված են պատկերներով ու սիմվոլներով։ Կարո՞ղ ես գուշակել, թե ինչ ենք արել այսօր, ընտրելով իսպաներեն ճիշտ նախադասությունը Pretérito Perfecto-ով։',
            ru: 'Эй, друг! Мы с Эрнесто каждый день ведем забавные дневники. Но вместо букв записали сегодняшние дела яркими картинками-эмодзи! Сможешь расшифровать, что именно мы сделали, выбрав правильную форму в Pretérito Perfecto?'
          }}
          language={language}
        />

        <div className="mt-8 flex gap-4 justify-center">
          <button
            id="start-game-4"
            onClick={handleStart}
            className="px-8 py-3 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold rounded-2xl shadow-lg shadow-teal-600/20 transition-all duration-200 cursor-pointer"
          >
            {labels.start}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {labels.exit}
          </button>
        </div>
      </div>
    );
  }

  if (gameState.isGameOver) {
    const won = gameState.score >= 45 && gameState.lives > 0;
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-6">{won ? '📝👓🥳' : '🕵️🕵️‍♀️💔'}</div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2 font-sans">
          {won ? labels.successTitle : labels.failureTitle}
        </h3>
        <p className="text-slate-500 mb-6 font-sans">
          {language === 'am' ? `Հավաքեցիր ${gameState.score} միավոր:` : `Вы набрали ${gameState.score} очков.`}
        </p>

        <div className="mb-6">
          <PedroErnestoBubble
            character={won ? 'ernesto' : 'pedro'}
            mood={won ? 'cheering' : 'sad'}
            text={
              won
                ? {
                    am: 'Հիանալի՜ է: Դուք բացահայտեցիք մեր բոլոր գաղտնիքները։ Իսպաներենի քո իմացությունը իսկապես օրեցօր աճում է։',
                    ru: 'Потрясающе! Ты разгадал все наши ребусы. Твой испанский прогрессирует с каждым днем!'
                  }
                : {
                    am: 'Դե՛, ոչինչ: Որոշ օրեր դժվար են վերծանվում։ Արի փորձենք նորից, մենք կհաջողենք:',
                    ru: 'Ну ничего! Некоторые дни были слишком таинственными. Давай сыграем еще разок, всё получится!'
                  }
            }
            language={language}
          />
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {labels.playAgain}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {labels.exit}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-100 max-w-2xl mx-auto">
      {/* Header stats */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100 font-mono text-sm">
        <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60 text-slate-600">
          {labels.log}: <span className="font-bold text-slate-800">{gameState.currentQuestionIndex + 1}/{activityQuestions.length}</span>
        </div>
        <div className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-xl border border-teal-200">
          📍 {labels.score}: <span className="font-bold">{gameState.score}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{labels.live}:</span>
          <div className="flex gap-1 text-base text-red-500">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={i < gameState.lives ? 'opacity-100' : 'opacity-20'}>
                ❤️
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Pictogram display */}
      <div className="mb-6 flex flex-col items-center p-6 bg-gradient-to-tr from-slate-50 to-slate-100/50 rounded-2xl border border-slate-200 text-center">
        <div className="text-xs uppercase tracking-wider text-teal-600 font-mono font-bold mb-2">
          {currentQuestion.character === 'pedro' 
            ? (language === 'am' ? 'Պեդրոյի օրագրից` ' : 'Из дневника Педро: ') 
            : (language === 'am' ? 'Էռնեստոյի օրագրից` ' : 'Из дневника Эрнесто: ')}
        </div>
        {/* Colorful floating characters */}
        <div className="text-5xl my-4 select-none tracking-widest leading-none drop-shadow">
          {currentQuestion.imageRepresentation}
        </div>
        <span className="text-xs text-slate-400 italic">
          {language === 'am' ? 'Վերծանի՛ր զինված սիմվոլները' : 'Разгадай тайный смысл символов'}
        </span>
      </div>

      {/* Answer lists */}
      <div className="space-y-3 mb-6">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedOpt === option;
          const isCorrectResponse = option === currentQuestion.correctOption;

          let btnStyle = 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800';
          if (selectedOpt !== null) {
            if (isCorrectResponse) {
              btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md shadow-emerald-500/10';
            } else if (isSelected) {
              btnStyle = 'bg-red-500 border-red-600 text-white shadow-md shadow-red-500/10';
            } else {
              btnStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(option)}
              className={`w-full p-4 text-left font-semibold font-mono rounded-xl border tracking-wide cursor-pointer transition-all ${btnStyle}`}
              disabled={selectedOpt !== null}
            >
              <div className="flex justify-between items-center text-sm md:text-base">
                <span>{option}</span>
                {selectedOpt !== null && isCorrectResponse && <span>✅</span>}
                {selectedOpt !== null && isSelected && !isCorrectResponse && <span>❌</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic educational response feedback */}
      {selectedOpt !== null && (
        <div className="space-y-4">
          <PedroErnestoBubble
            character={currentQuestion.character}
            mood={isCorrect ? 'happy' : 'sad'}
            text={
              isCorrect
                ? {
                    am: `${labels.correctBadge}։ ${currentQuestion.translation.am}`,
                    ru: `${labels.correctBadge}! ${currentQuestion.translation.ru}`
                  }
                : {
                    am: `${labels.incorrectBadge}։ Ճիշտ պատասխանն էր՝ "${currentQuestion.correctOption}" (${currentQuestion.translation.am})`,
                    ru: `${labels.incorrectBadge}! На самом деле: "${currentQuestion.correctOption}" (${currentQuestion.translation.ru})`
                  }
            }
            language={language}
          />
          <div className="p-3 bg-teal-50 border border-teal-100/60 rounded-xl text-xs text-teal-900 font-sans leading-relaxed">
            <span className="font-semibold">💡 {language === 'am' ? 'Իմացի՛ր ավելին՝ ' : 'Узнай больше: '}</span>
            {language === 'am' ? currentQuestion.explanation.am : currentQuestion.explanation.ru}
          </div>

          <div className="text-right">
            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-slate-800 text-white font-medium rounded-xl hover:bg-slate-900 active:scale-95 transition-all cursor-pointer font-sans"
            >
              {labels.next} ➔
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
