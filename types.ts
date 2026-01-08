
export enum Difficulty {
  LOW = '하',
  MEDIUM = '중',
  HIGH = '상'
}

export interface QuizItem {
  id: string;
  word: string;      // Kanji or Katakana
  reading?: string;   // Hiragana for Kanji
  meaning: string;    // Korean meaning
  options: string[];  // 4 choices
  difficulty: Difficulty;
}

export interface GameState {
  score: number;
  currentQuizIndex: number;
  quizList: QuizItem[];
  difficulty: Difficulty;
  isGameOver: boolean;
  streak: number;
}
