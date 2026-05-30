import React from 'react';
import { CharacterType, CharacterMood, Language, MultilingualText } from './types';

interface PedroErnestoBubbleProps {
  character: CharacterType;
  mood: CharacterMood;
  text: MultilingualText;
  language: Language;
  extraTip?: string | MultilingualText;
}

export const PedroErnestoBubble: React.FC<PedroErnestoBubbleProps> = ({
  character,
  mood,
  text,
  language,
  extraTip
}) => {
  const isPedro = character === 'pedro';
  
  // Custom styled CSS character avatar utilizing pure SVGs/CSS
  const renderAvatar = () => {
    if (isPedro) {
      return (
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
          {/* Avatar Ring */}
          <div className="absolute inset-0 bg-amber-500 rounded-full border-4 border-amber-300 shadow-md animate-pulse"></div>
          {/* Pedro Vector Graphic */}
          <svg className="absolute inset-2 w-[80%] h-[80%] mx-auto" viewBox="0 0 100 100" fill="none">
            {/* Skin */}
            <circle cx="50" cy="45" r="30" fill="#fcd34d" />
            {/* Eyes */}
            <circle cx="40" cy="42" r="3.5" fill="#332211" />
            <circle cx="60" cy="42" r="3.5" fill="#332211" />
            {/* Eyebrows */}
            <path d="M33 34 C 38 31, 42 34, 45 36" stroke="#332211" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M67 34 C 62 31, 58 34, 55 36" stroke="#332211" strokeWidth="2.5" strokeLinecap="round" />
            {/* Cheeks */}
            <circle cx="34" cy="48" r="4" fill="#f87171" opacity="0.6" />
            <circle cx="66" cy="48" r="4" fill="#f87171" opacity="0.6" />
            
            {/* Mouth / Smile & Mustache */}
            {mood === 'happy' || mood === 'cheering' ? (
              <>
                {/* Big grin */}
                <path d="M 40 55 Q 50 64 60 55" stroke="#332211" strokeWidth="3" fill="#fca5a5" strokeLinecap="round" />
              </>
            ) : mood === 'sad' ? (
              <>
                {/* Sad mouth */}
                <path d="M 42 58 Q 50 51 58 58" stroke="#332211" strokeWidth="3" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Normal smile */}
                <path d="M 43 53 Q 50 58 57 53" stroke="#332211" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            )}

            {/* Pedro's Famous Spanish Mustache */}
            <path 
              d="M 50 52 C 38 48, 25 54, 25 58 C 25 58, 38 58, 48 54 C 52 54, 62 58, 75 58 C 75 54, 62 48, 50 52 Z" 
              fill="#1e1b4b" 
              className="transition-all duration-300"
            />

            {/* Chef Hat or Red Hair / Bandana */}
            <path d="M 28 25 C 28 12, 72 12, 72 25 Z" fill="#eb5a3c" />
            <path d="M 35 25 L 65 25" stroke="#ffffff" strokeWidth="3" />
            {/* Nose */}
            <ellipse cx="50" cy="46" rx="4" ry="5" fill="#f59e0b" />
          </svg>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-amber-600 text-amber-50 text-[10px] font-bold px-2 py-0.5 rounded-full shadow border border-amber-400 uppercase tracking-wider">
            Pedro
          </div>
        </div>
      );
    } else {
      return (
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
          {/* Avatar Ring */}
          <div className="absolute inset-0 bg-emerald-600 rounded-full border-4 border-emerald-400 shadow-md"></div>
          {/* Ernesto Vector Graphic */}
          <svg className="absolute inset-2 w-[80%] h-[80%] mx-auto" viewBox="0 0 100 100" fill="none">
            {/* Hair */}
            <path d="M 22 45 C 18 20, 82 20, 78 45 Z" fill="#4b5563" />
            {/* Skin */}
            <circle cx="50" cy="48" r="28" fill="#fef08a" />
            {/* Hair outline */}
            <path d="M 25 35 C 35 25, 65 25, 75 35" stroke="#374151" strokeWidth="5" strokeLinecap="round" />
            {/* Clever Spectacles / Glasses */}
            <circle cx="38" cy="45" r="9" stroke="#1e293b" strokeWidth="3" fill="#ffffff" fillOpacity="0.3" />
            <circle cx="62" cy="45" r="9" stroke="#1e293b" strokeWidth="3" fill="#ffffff" fillOpacity="0.3" />
            <line x1="47" y1="45" x2="53" y2="45" stroke="#1e293b" strokeWidth="3" />
            {/* Eyes behind glasses */}
            <circle cx="38" cy="45" r="2.5" fill="#1e293b" />
            <circle cx="62" cy="45" r="2.5" fill="#1e293b" />
            {/* Blushing cheeks */}
            <circle cx="31" cy="54" r="3.5" fill="#ec4899" opacity="0.5" />
            <circle cx="69" cy="54" r="3.5" fill="#ec4899" opacity="0.5" />
            {/* Nose */}
            <path d="M 50 45 L 48 51 L 52 51 Z" fill="#d97706" />
            
            {/* Mouth */}
            {mood === 'happy' || mood === 'cheering' ? (
              <path d="M 44 57 Q 50 63 56 57" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            ) : mood === 'sad' ? (
              <path d="M 44 60 Q 50 54 56 60" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            ) : mood === 'surprised' ? (
              <circle cx="50" cy="58" r="3.5" fill="#1e293b" />
            ) : (
              <line x1="44" y1="58" x2="56" y2="58" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-emerald-700 text-emerald-50 text-[10px] font-bold px-2 py-0.5 rounded-full shadow border border-emerald-500 uppercase tracking-wider">
            Ernesto
          </div>
        </div>
      );
    }
  };

  const textToDisplay = () => {
    switch (language) {
      case 'am':
        return text.am;
      case 'ru':
        return text.ru;
      case 'both':
      default:
        return (
          <div className="space-y-2">
            <p className="text-slate-800 font-medium">{text.am}</p>
            <div className="border-t border-slate-200/60 pt-1">
              <p className="text-xs text-slate-500 italic font-sans">{text.ru}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-3xl bg-white shadow-md border-2 border-yellow-400 transition-all duration-300">
      {renderAvatar()}
      
      <div className="relative flex-1 bg-amber-50/50 rounded-2xl p-4 border border-amber-200/80 w-full">
        {/* Chat bubble pointer (Only visible on larger screens) */}
        <div className="hidden sm:block absolute left-[-8px] top-6 w-4 h-4 bg-amber-50/50 border-l border-b border-amber-200/80 rotate-45"></div>
        
        <div className="text-sm prose prose-slate">
          {textToDisplay()}
        </div>

        {extraTip && (
          <div className="mt-3 text-xs bg-yellow-100/50 text-red-950 p-2.5 rounded-xl border border-yellow-250 border-yellow-350 flex items-start gap-1.5 font-sans">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5 text-amber-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <span className="font-extrabold text-red-700">{language === 'am' ? 'Խորհուրդ՝ ' : 'Совет: '}</span>
              {typeof extraTip === 'string' ? extraTip : (language === 'am' ? extraTip.am : extraTip.ru)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
