
import { Difficulty, QuizItem } from './types';

export const INITIAL_QUIZ_DATA: QuizItem[] = [
  // Low (Basic Hiragana/Katakana)
  {
    id: 'l1',
    word: 'りんご',
    meaning: '사과',
    options: ['사과', '포도', '바나나', '수박'],
    difficulty: Difficulty.LOW
  },
  {
    id: 'l2',
    word: 'カメラ',
    meaning: '카메라',
    options: ['시계', '카메라', '휴대폰', '안경'],
    difficulty: Difficulty.LOW
  },
  {
    id: 'l3',
    word: 'ねこ',
    meaning: '고양이',
    options: ['개', '고양이', '토끼', '햄스터'],
    difficulty: Difficulty.LOW
  },
  // Medium (Basic Kanji)
  {
    id: 'm1',
    word: '先生',
    reading: 'せんせい',
    meaning: '선생님',
    options: ['선생님', '학생', '의사', '경찰'],
    difficulty: Difficulty.MEDIUM
  },
  {
    id: 'm2',
    word: '会社',
    reading: 'かいしゃ',
    meaning: '회사',
    options: ['학교', '병원', '회사', '은행'],
    difficulty: Difficulty.MEDIUM
  },
  // High (Advanced)
  {
    id: 'h1',
    word: '脆弱',
    reading: 'ぜいじゃく',
    meaning: '취약',
    options: ['강력', '취약', '단단함', '유연함'],
    difficulty: Difficulty.HIGH
  }
];

export const KUMA_THEME_COLORS = {
  pink: '#ffb7c5',
  darkPink: '#ff8da1',
  cream: '#fffdf0',
  brown: '#8b4513'
};
