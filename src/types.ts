export type PageType = 'login' | 'home' | 'materi' | 'kuis' | 'koreksi' | 'riwayat' | 'bantuan';

export interface StudentRecord {
  id: string;
  name: string;
  avatar: string;
  classGroup: string;
  lessonName: string;
  date: string;
  score: number;
  latinKey: string;
  aiDetectedText: string;
  corrections: Array<{
    type: 'error' | 'warning';
    title: string;
    description: string;
  }>;
  advice: string;
  studentImage?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  javaneseText: string;
  options: string[];
  correctAnswer: string;
}

export interface JavaneseCharacter {
  id: string;
  char: string;
  latin: string;
  exampleWord: string;
  exampleMeaning: string;
  iconName: string;
  audioKey: string;
}
