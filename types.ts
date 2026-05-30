export type Language = 'am' | 'ru' | 'both';

export type CharacterType = 'pedro' | 'ernesto';

export type CharacterMood = 'neutral' | 'happy' | 'sad' | 'surprised' | 'explaining' | 'cheering';

export interface GameProgress {
  unlocked: boolean;
  highScore: number;
  completed: boolean;
}

export interface GameState {
  score: number;
  currentQuestionIndex: number;
  isGameOver: boolean;
  isStarted: boolean;
  lives: number;
}

// Explanation content translation format
export interface MultilingualText {
  am: string;
  ru: string;
}

export interface GrammarItem {
  id: string;
  title: MultilingualText;
  content: MultilingualText;
  examples: Array<{
    spanish: string;
    translationAm: string;
    translationRu: string;
    explanation?: MultilingualText;
  }>;
}

// Game 1: "El Tesoro de los Verbos" - Conjugation matching/input
export interface ConjugationQuestion {
  id: number;
  verb: string; // e.g. hablar, comer, vivir
  pronoun: string; // e.g. yo, tú, ella
  translation: MultilingualText;
  correctAnswer: string; // e.g. he hablado, has comido
  options: string[]; // multi-choice options
  tip: MultilingualText;
}

// Game 2: "La Sopa de Participios" - Match active verb with its active participle
export interface ParticiplePair {
  id: number;
  infinitive: string;
  participle: string;
  isIrregular: boolean;
  translation: MultilingualText;
}

// Game 3: "El Laberinto de Tiempo" - Reassemble spanish words in correct order
export interface MazeQuestion {
  id: number;
  scrambledWords: string[];
  correctSentence: string;
  translation: MultilingualText;
  clue: MultilingualText;
}

// Game 4: "¿Qué Han Hecho Hoy?" - Select the correct action Pedro/Ernesto did based on visuals or narration
export interface ActivityQuestion {
  id: number;
  character: CharacterType;
  imageRepresentation: string; // visual emoji representation
  options: string[]; // Spanish options
  correctOption: string;
  translation: MultilingualText;
  explanation: MultilingualText;
}

// Game 5: "Atrapa las Estrellas Auxiliares" - Active clicker or speed quiz matching pronouns to aux (he, has, ha, hemos, habéis, han)
export interface StarQuestion {
  id: number;
  pronoun: string;
  correctAuxiliary: 'he' | 'has' | 'ha' | 'hemos' | 'habéis' | 'han';
}

// Game 6: "La Batalla de las Frases" - True or False if sentence has correct Pretérito Perfecto grammar
export interface BattleQuestion {
  id: number;
  sentence: string;
  isValid: boolean;
  correction?: string;
  translation: MultilingualText;
  explanation: MultilingualText;
}
