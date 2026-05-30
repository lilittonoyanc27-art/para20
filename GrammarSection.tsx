import React, { useState } from 'react';
import { Language } from './types';
import { grammarExplanations } from './data';
import { PedroErnestoBubble } from './PedroErnestoBubble';

interface GrammarSectionProps {
  language: Language;
}

export const GrammarSection: React.FC<GrammarSectionProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<string>('intro');

  const activeGrammar = grammarExplanations.find((item) => item.id === activeTab) || grammarExplanations[0];

  const getLabel = (am: string, ru: string) => {
    if (language === 'am') return am;
    return ru;
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border-4 border-yellow-400 max-w-4xl mx-auto">
      {/* Header & Character intro */}
      <div className="mb-6">
        <PedroErnestoBubble
          character="ernesto"
          mood="explaining"
          text={{
            am: 'Ողջո՜ւյն, իմ սիրելի՛ բարեկամ։ Ես Էռնեստոն եմ։ Ստորև ներկայացված է Pretérito Perfecto-ի քերականության ամբողջ գաղտնիքը։ Կարդա՛, նոր անցիր խաղերին։',
            ru: 'Привет, мой дорогой друг! Я Эрнесто. Ниже раскрыт весь секрет грамматики Pretérito Perfecto. Изучи правила, прежде чем переходить к играм!'
          }}
          language={language}
        />
      </div>

      {/* Tabs Menu */}
      <div className="flex flex-wrap gap-2.5 mb-6 border-b border-amber-100 pb-5">
        {grammarExplanations.map((item) => (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={`px-4.5 py-2.5 text-xs font-black rounded-full uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeTab === item.id
                ? 'bg-red-600 text-white shadow-md border-b-2 border-red-800 scale-102'
                : 'bg-amber-100/70 text-red-950 hover:bg-amber-200/80 hover:text-red-900'
            }`}
          >
            {getLabel(item.title.am, item.title.ru)}
          </button>
        ))}
      </div>

      {/* Active Rulesheet Display */}
      <div className="space-y-6">
        {/* Explanation text */}
        <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/60 font-sans">
          <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
            <span className="w-2.5 h-6 bg-emerald-600 rounded-full inline-block"></span>
            {getLabel(activeGrammar.title.am, activeGrammar.title.ru)}
          </h3>
          <p className="whitespace-pre-line text-sm text-slate-600 leading-relaxed font-sans">
            {getLabel(activeGrammar.content.am, activeGrammar.content.ru)}
          </p>
        </div>

        {/* HABER conjugation grid specific widget for visual ease */}
        {activeTab === 'haber' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { pr: 'Yo', ex: 'he', pronam: 'Ես', proru: 'Я' },
              { pr: 'Tú', ex: 'has', pronam: 'Դու', proru: 'Ты' },
              { pr: 'Él/Ella/Usted', ex: 'ha', pronam: 'Նա', proru: 'Он/Она' },
              { pr: 'Nosotros/as', ex: 'hemos', pronam: 'Մենք', proru: 'Мы' },
              { pr: 'Vosotros/as', ex: 'habéis', pronam: 'Դուք (իսպ.)', proru: 'Вы' },
              { pr: 'Ellos/as/Uds.', ex: 'han', pronam: 'Նրանք', proru: 'Они' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-4 rounded-xl border border-amber-200 text-center shadow-xs"
              >
                <div className="text-xs text-amber-800/80 font-mono mb-1">
                  {item.pr} <span className="text-slate-400">({getLabel(item.pronam, item.proru)})</span>
                </div>
                <div className="text-2xl font-bold font-mono text-amber-700">{item.ex}</div>
              </div>
            ))}
          </div>
        )}

        {/* Examples of conjugation */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {language === 'am' ? 'Օրինակներ և Խոնարհումներ' : 'Примеры и употребление'}
          </h4>
          <div className="grid gap-3">
            {activeGrammar.examples.map((ex, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-all duration-150"
              >
                <div className="font-mono text-base font-bold text-emerald-700 mb-1">
                  {ex.spanish}
                </div>
                <div className="text-sm text-slate-700 font-sans">
                  {language === 'am' ? ex.translationAm : ex.translationRu}
                </div>
                {ex.explanation && (
                  <div className="mt-2 text-xs text-slate-500 italic bg-white px-3 py-1.5 rounded-lg border border-slate-100 font-sans">
                    {getLabel(ex.explanation.am, ex.explanation.ru)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Visual Help from Pedro */}
        <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/80">
          <PedroErnestoBubble
            character="pedro"
            mood="happy"
            text={{
              am: 'Հիշի՜ր, իսպաներենում HABER-ն ու Participio-ն երբեք չեն բաժանվում։ Եթե ցանկանում ես ասել «դեռ չեմ կերել», կասես՝ «No he comido todavía»։ «No»-ն դիր Haber-ից առաջ, իսկ «todavía»-ն՝ վերջում։',
              ru: 'Запомни! В испанском языке вспомогательный глагол HABER и причастие никогда не разделяются другими словами! Отрицание «No» всегда ставится перед глаголом (например, «No he comido todavía»).'
            }}
            language={language}
          />
        </div>
      </div>
    </div>
  );
};
