import React, { useState } from 'react';
import { Language, GameState } from './types';
import { conjugationQuestions } from './data';
import { PedroErnestoBubble } from './PedroErnestoBubble';

interface VerbTreasureProps {
  language: Language;
  onGameComplete: (score: number) => void;
  onExit: () => void;
}

export const VerbTreasure: React.FC<VerbTreasureProps> = ({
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

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [hasCheatedTip, setHasCheatedTip] = useState<boolean>(false);

  const currentQuestion = conjugationQuestions[gameState.currentQuestionIndex];

  const handleStart = () => {
    setGameState({
      score: 0,
      currentQuestionIndex: 0,
      isGameOver: false,
      isStarted: true,
      lives: 3
    });
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
  };

  const handleAnswerSelect = (option: string) => {
    if (selectedAnswer !== null) return; // Prevent multiple clicks

    setSelectedAnswer(option);
    const correct = option === currentQuestion.correctAnswer;
    setIsAnswerCorrect(correct);

    if (correct) {
      setGameState((prev) => ({
        ...prev,
        score: prev.score + 10
      }));
    } else {
      setGameState((prev) => ({
        ...prev,
        lives: prev.lives - 1
      }));
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setHasCheatedTip(false);

    const isLastQuestion = gameState.currentQuestionIndex === conjugationQuestions.length - 1;
    const isOutOfLives = gameState.lives <= (isAnswerCorrect ? 0 : 1); // accounts for potential life loss prior to state update

    if (isLastQuestion || isOutOfLives || gameState.lives <= 0) {
      setGameState((prev) => ({ ...prev, isGameOver: true }));
      onGameComplete(gameState.score + (isAnswerCorrect ? 10 : 0));
    } else {
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
    }
  };

  const currentLabel = {
    lives: language === 'am' ? 'Կյանքեր' : 'Жизни',
    score: language === 'am' ? 'Միավորներ' : 'Счет',
    question: language === 'am' ? 'Հարց' : 'Вопрос',
    gold: language === 'am' ? 'Ոսկի' : 'Золото',
    next: language === 'am' ? 'Հաջորդը' : 'Далее',
    chestUnlocked: language === 'am' ? 'Կեցցե՛ս, գանձարանը բացվեց' : 'Ура! Сундук открылся!',
    chestLocked: language === 'am' ? 'Օյ, գանձարանը փակ մնաց' : 'Ой, сундук остался закрытым!',
    playAgain: language === 'am' ? 'Խաղալ կրկին' : 'Играть снова',
    showTip: language === 'am' ? 'Հուշում' : 'Подсказка',
    exit: language === 'am' ? 'Ելք' : 'Выход'
  };

  if (!gameState.isStarted) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <div className="text-6xl animate-bounce">🪙🔐📦</div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4 font-sans">
          {language === 'am' ? 'Խաղ 1. Բայերի Գանձարանը' : 'Игра 1: Сокровище глаголов'}
        </h2>
        
        <PedroErnestoBubble
          character="pedro"
          mood="neutral"
          text={{
            am: 'Է՜յ, ամիգո՛։ Ես խոհանոցում պահել եմ իմ ամենահամեղ բաղադրատոմսերի գանձարանը, բայց այն փականքով է։ Ճիշտ խոնարհի՛ր բայերը՝ բանալիներ ստանալու և սնդուկը բացելու համար։',
            ru: 'Эй, амиго! Я храню в сундуке свои секретные деликатесные рецепты, но сундук заперт на хитрый грамматический замок. Спрягай глаголы правильно, чтобы получить ключи!'
          }}
          language={language}
        />

        <div className="mt-8 flex gap-4 justify-center">
          <button
            id="start-game-1"
            onClick={handleStart}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-semibold rounded-2xl shadow-lg shadow-amber-500/20 transition-all duration-200 cursor-pointer"
          >
            {language === 'am' ? 'Սկսել Խաղը' : 'Начать игру'}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {currentLabel.exit}
          </button>
        </div>
      </div>
    );
  }

  if (gameState.isGameOver) {
    const minWinScore = 60;
    const won = gameState.score >= minWinScore && gameState.lives > 0;

    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-6">
          {won ? '🔓🎁👑' : '🔒💀🥩'}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2 font-sans">
          {won ? currentLabel.chestUnlocked : currentLabel.chestLocked}
        </h3>
        <p className="text-slate-500 mb-6 font-sans">
          {language === 'am' 
            ? `Դուք հավաքեցիք ${gameState.score} միավոր:` 
            : `Вы набрали ${gameState.score} очков.`}
        </p>

        <div className="mb-6">
          <PedroErnestoBubble
            character="pedro"
            mood={won ? 'cheering' : 'sad'}
            text={
              won 
                ? {
                    am: 'Ապրե՜ս, ամիգո: Դու բացեցիր սնդուկը և գտար իմ ոսկե բաղադրատոմսերը։ Քո գիտելիքները փայլուն են:',
                    ru: 'Великолепно, амиго! Ты открыл сундук и достал мои золотые кулинарные рецепты. Твои знания Pretérito Perfecto превосходны!'
                  }
                : {
                    am: 'Օխ, ցավալի է... Բանալիները կոտրվեցին։ Փորձիր նորից, և մենք միասին կիսպանախ խոսենք։',
                    ru: 'Ох, какая жалость... Ключи сломались в замке! Давай вернемся к теории и попробуем еще раз!'
                  }
            }
            language={language}
          />
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-2xl shadow-md transition-all duration-200 cursor-pointer"
          >
            {currentLabel.playAgain}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {currentLabel.exit}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-100 max-w-2xl mx-auto">
      {/* Game Stats */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100 font-mono text-sm">
        <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60 text-slate-600">
          {currentLabel.question}: <span className="font-bold text-slate-800">{gameState.currentQuestionIndex + 1}/{conjugationQuestions.length}</span>
        </div>
        <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl border border-amber-200">
          <span>🪙 {currentLabel.gold}:</span>
          <span className="font-bold">{gameState.score}g</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{currentLabel.lives}:</span>
          <div className="flex gap-1 text-base text-red-500">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={i < gameState.lives ? 'opacity-100' : 'opacity-20 animate-wiggle'}>
                ❤️
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Pronoun Verb Prompt */}
      <div className="text-center bg-gradient-to-tr from-amber-50/40 via-white to-amber-50/10 p-6 rounded-2xl border border-amber-100/60 mb-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-amber-600/80 mb-1">
          {currentQuestion.pronoun} + ({currentQuestion.verb})
        </div>
        <div className="text-3xl font-extrabold text-slate-800 font-mono tracking-wide">
          {currentQuestion.pronoun.toUpperCase()}{' '}
          <span className="text-amber-500 border-b-4 border-dashed border-amber-300 px-2">______</span>
        </div>
        <div className="mt-3 text-sm text-slate-500 font-sans italic">
          {language === 'am' ? currentQuestion.translation.am : currentQuestion.translation.ru}
        </div>
      </div>

      {/* Multiple Choices Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedAnswer === option;
          const isCorrectOption = option === currentQuestion.correctAnswer;
          
          let buttonBg = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700';
          if (selectedAnswer !== null) {
            if (isCorrectOption) {
              buttonBg = 'bg-emerald-500 border-emerald-600 text-white shadow-md shadow-emerald-500/10';
            } else if (isSelected) {
              buttonBg = 'bg-red-500 border-red-600 text-white shadow-md shadow-red-500/10';
            } else {
              buttonBg = 'bg-slate-100/50 border-slate-200 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswerSelect(option)}
              className={`p-4 rounded-xl border text-left font-mono font-medium transition-all duration-200 text-base cursor-pointer flex justify-between items-center ${buttonBg}`}
              disabled={selectedAnswer !== null}
            >
              <span>{option}</span>
              {selectedAnswer !== null && isCorrectOption && <span>✅</span>}
              {selectedAnswer !== null && isSelected && !isCorrectOption && <span>❌</span>}
            </button>
          );
        })}
      </div>

      {/* Dynamic Feedback from Pedro */}
      {selectedAnswer !== null ? (
        <div className="space-y-4">
          <PedroErnestoBubble
            character="pedro"
            mood={isAnswerCorrect ? 'happy' : 'sad'}
            text={
              isAnswerCorrect
                ? {
                    am: 'Հիանալի՜ է։ Ճիշտ ընտրություն է, դու արժանի ես գանձերի բանալուն։',
                    ru: 'Великолепно! Ты ответил правильно, получаешь ключ от сундука!'
                  }
                : {
                    am: 'Վա՜յ, սխալվեցիր։ Բայց ոչինչ, սովորում ենք մեր սխալների վրա։ Կարդա՛ իմ հուշումը ներքևում։',
                    ru: 'Ой, ошибка! Ничего страшного, на ошибках учатся. Почитай мою подсказку.'
                  }
            }
            language={language}
          />
          
          {!isAnswerCorrect && (
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-xs text-amber-900 font-sans">
              <span className="font-bold">💡 {currentLabel.showTip}: </span>
              {language === 'am' ? currentQuestion.tip.am : currentQuestion.tip.ru}
            </div>
          )}

          <div className="text-right">
            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-slate-800 text-white font-medium rounded-xl hover:bg-slate-900 active:scale-95 transition-all cursor-pointer font-sans"
            >
              {currentLabel.next} ➔
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <button
            onClick={() => setHasCheatedTip((c) => !c)}
            className="text-xs text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-1 cursor-pointer font-sans"
          >
            <span>💡 {currentLabel.showTip}</span>
          </button>
          {hasCheatedTip && (
            <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200/60 p-2.5 rounded-lg max-w-sm font-sans animate-fade-in">
              {language === 'am' ? currentQuestion.tip.am : currentQuestion.tip.ru}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
