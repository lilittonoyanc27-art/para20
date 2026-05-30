import React, { useState } from 'react';
import { Language, GameState } from './types';
import { battleQuestions } from './data';
import { PedroErnestoBubble } from './PedroErnestoBubble';

interface SentenceBattleProps {
  language: Language;
  onGameComplete: (score: number) => void;
  onExit: () => void;
}

export const SentenceBattle: React.FC<SentenceBattleProps> = ({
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

  const [chosenAnswer, setChosenAnswer] = useState<boolean | null>(null);
  const [isResponseCorrect, setIsResponseCorrect] = useState<boolean | null>(null);

  const currentQuestion = battleQuestions[gameState.currentQuestionIndex];

  const handleStart = () => {
    setGameState({
      score: 0,
      currentQuestionIndex: 0,
      isGameOver: false,
      isStarted: true,
      lives: 3
    });
    setChosenAnswer(null);
    setIsResponseCorrect(null);
  };

  const handleVerdictSelection = (verdict: boolean) => {
    if (chosenAnswer !== null) return;

    setChosenAnswer(verdict);
    const correct = verdict === currentQuestion.isValid;
    setIsResponseCorrect(correct);

    if (correct) {
      setGameState((prev) => ({
        ...prev,
        score: prev.score + 25
      }));
    } else {
      setGameState((prev) => ({
        ...prev,
        lives: prev.lives - 1
      }));
    }
  };

  const handleNext = () => {
    setChosenAnswer(null);
    setIsResponseCorrect(null);

    const isLast = gameState.currentQuestionIndex === battleQuestions.length - 1;
    const isNoLives = gameState.lives <= (isResponseCorrect ? 0 : 1);

    if (isLast || isNoLives || gameState.lives <= 0) {
      setGameState((prev) => ({ ...prev, isGameOver: true }));
      onGameComplete(gameState.score + (isResponseCorrect ? 25 : 0));
    } else {
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
    }
  };

  const labels = {
    exit: language === 'am' ? 'Ելք' : 'Выход',
    start: language === 'am' ? 'Սկսել Մարտը' : 'Начать битву',
    title: language === 'am' ? 'Խաղ 6. Նախադասությունների Մարտ' : 'Игра 6: Битва предложений',
    lives: language === 'am' ? 'Կյանքեր' : 'Попытки',
    score: language === 'am' ? 'Միավորներ' : 'Счет',
    level: language === 'am' ? 'Մարտ' : 'Битва',
    truth: language === 'am' ? 'Ճիշտ է (Verdad)' : 'Верно (Verdad)',
    lie: language === 'am' ? 'Սխալ է (Mentira)' : 'С ошибкой (Mentira)',
    correctBadge: language === 'am' ? 'Դուք փրկվեցիք' : 'Удачно!',
    incorrectBadge: language === 'am' ? 'Դուք պարտվեցիք' : 'Ранение!',
    correctionLabel: language === 'am' ? 'Իրականում ճիշտ տարբերակն է` ' : 'А как правильно? ',
    next: language === 'am' ? 'Հաջորդը' : 'Далее',
    playAgain: language === 'am' ? 'Խաղալ կրկին' : 'Играть снова',
    successTitle: language === 'am' ? 'Դուք հաղթեցիք քերականական մարտում' : 'Вы выиграли великую битву!',
    failureTitle: language === 'am' ? 'Մարտը պարտվեց' : 'Орден разбит!'
  };

  if (!gameState.isStarted) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <div className="text-6xl animate-bounce">⚔️🛡️🏰</div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4 font-sans">
          {labels.title}
        </h2>
        
        <PedroErnestoBubble
          character="pedro"
          mood="cheering"
          text={{
            am: 'Է՜յ, քաջ հերո՛ս։ Սա վերջին, ամենադժվար մարտահրավերն է։ Չար քերականական ասպետները նախադասությունների մեջ սխալներ են թաքցրել։ Բացահայտի՛ր դրանք։ Decidir: Ասա՛՝ արդյոք նախադասությունը ճիշտ է (Verdad), թե՞ սխալներով (Mentira):',
            ru: 'Эй, отважный герой! Это финальное, самое трудное сражение. Злые грамматические рыцари подбросили в свитки уловки и ошибки! Решай: написана ли фраза правильно (Verdad) или в ней допущена нелепая ошибка (Mentira).'
          }}
          language={language}
        />

        <div className="mt-8 flex gap-4 justify-center">
          <button
            id="start-game-6"
            onClick={handleStart}
            className="px-8 py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold rounded-2xl shadow-lg shadow-red-600/20 transition-all duration-200 cursor-pointer"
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
    const won = gameState.score >= 100 && gameState.lives > 0;
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-6">{won ? '👑🏰🦄' : '☠️🧟‍♂️💥'}</div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2 font-sans">
          {won ? labels.successTitle : labels.failureTitle}
        </h3>
        <p className="text-slate-500 mb-6 font-sans">
          {language === 'am' ? `Հավաքեցիր ${gameState.score} միավոր:` : `Вы набрали ${gameState.score} очков.`}
        </p>

        <div className="mb-6">
          <PedroErnestoBubble
            character={won ? 'pedro' : 'ernesto'}
            mood={won ? 'cheering' : 'sad'}
            text={
              won
                ? {
                    am: 'Փա՜ռք քեզ, հաղթանա՛կ: Մենք ոչնչացրեցինք բոլոր քերականական սխալները։ Դուք այլևս երբեք սխալներ չեք անի Pretérito Perfecto-ում։',
                    ru: 'Слава победителю! Ты сокрушил грамматических монстров. Твои навыки Pretérito Perfecto совершенны, теперь ты готов разговаривать в Испании или Латинской Америке!'
                  }
                : {
                    am: 'Ասպետները հաղթեցին այս անգամ... Բայց մենք կհավաքենք նոր ուժեր և կպայքարենք նորից։',
                    ru: 'Рыцари ошибок победили в этой схватке... Но Орден Грамматики соберется с силами! Давай пройдем правила и попробуем еще раз!'
                  }
            }
            language={language}
          />
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-2xl transition-all duration-200 cursor-pointer"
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
      {/* Game stats */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100 font-mono text-sm">
        <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60 text-slate-600">
          {labels.level}: <span className="font-bold text-slate-800">{gameState.currentQuestionIndex + 1}/{battleQuestions.length}</span>
        </div>
        <div className="bg-red-50 text-red-700 px-3 py-1.5 rounded-xl border border-red-200">
          🛡️ {labels.score}: <span className="font-bold">{gameState.score}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{labels.lives}:</span>
          <div className="flex gap-1 text-base text-red-500">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={i < gameState.lives ? 'opacity-100' : 'opacity-20'}>
                ❤️
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Medieval scroll representing the sentence */}
      <div className="relative mb-6 p-6 sm:p-8 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-2xl border-2 border-amber-200 text-center shadow-inner overflow-hidden font-mono">
        <div className="absolute top-1 right-2 text-3xl opacity-15">📜</div>
        <div className="text-xs uppercase font-extrabold tracking-widest text-amber-800 opacity-60 mb-2">
          {language === 'am' ? 'Ստուգի՛ր նախադասությունը՝' : 'Проверь свиток на ошибки:'}
        </div>
        <p className="text-xl sm:text-2xl font-extrabold text-slate-800 mb-3 tracking-wide leading-relaxed selection:bg-amber-200">
          « {currentQuestion.sentence} »
        </p>
        <p className="text-xs text-slate-500 font-sans italic">
          {language === 'am' ? currentQuestion.translation.am : currentQuestion.translation.ru}
        </p>
      </div>

      {/* Choice Buttons */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => handleVerdictSelection(true)}
          className={`py-4 rounded-xl border text-center font-bold font-sans transition-all duration-200 cursor-pointer active:scale-95 ${
            chosenAnswer !== null
              ? currentQuestion.isValid
                ? 'bg-emerald-500 border-emerald-600 text-white'
                : chosenAnswer === true
                ? 'bg-red-500 border-red-600 text-white'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-55'
              : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800'
          }`}
          disabled={chosenAnswer !== null}
        >
          {labels.truth} 👍
        </button>

        <button
          onClick={() => handleVerdictSelection(false)}
          className={`py-4 rounded-xl border text-center font-bold font-sans transition-all duration-200 cursor-pointer active:scale-95 ${
            chosenAnswer !== null
              ? !currentQuestion.isValid
                ? 'bg-emerald-500 border-emerald-600 text-white'
                : chosenAnswer === false
                ? 'bg-red-500 border-red-600 text-white'
                : 'bg-slate-100 border-slate-200 text-slate-400 opacity-55'
              : 'bg-red-50 hover:bg-red-100 border-red-200 text-red-800'
          }`}
          disabled={chosenAnswer !== null}
        >
          {labels.lie} 👎
        </button>
      </div>

      {/* Deep Feedback & Explanations from our masters */}
      {chosenAnswer !== null && (
        <div className="space-y-4">
          <PedroErnestoBubble
            character={isResponseCorrect ? 'pedro' : 'ernesto'}
            mood={isResponseCorrect ? 'happy' : 'sad'}
            text={
              isResponseCorrect
                ? {
                    am: `${labels.correctBadge}։ Դուք ճիշտ որոշեցիք նախադասության կարգավիճակը։`,
                    ru: `${labels.correctBadge}! Твое чутье грамматики тебя не подвело.`
                  }
                : {
                    am: `${labels.incorrectBadge}։ Օխ, սխալվեցիք։ Ասպետները հարվածեցին մեզ։`,
                    ru: `${labels.incorrectBadge}! Рыцари ошибок нанесли нам удар.`
                  }
            }
            language={language}
          />

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 font-sans text-stone-800 text-xs sm:text-sm">
            {!currentQuestion.isValid && currentQuestion.correction && (
              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-150 text-emerald-900 font-mono">
                <span className="font-bold">{labels.correctionLabel}</span>
                <span className="font-extrabold text-base block mt-1">{currentQuestion.correction}</span>
              </div>
            )}
            <div className="leading-relaxed">
              <span className="font-semibold block text-slate-500 uppercase tracking-wider text-[10px] mb-1">
                {language === 'am' ? 'Քերականական Բացատրություն՝' : 'Разбор полетов: '}
              </span>
              {language === 'am' ? currentQuestion.explanation.am : currentQuestion.explanation.ru}
            </div>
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
