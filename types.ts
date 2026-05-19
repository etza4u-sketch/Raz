export interface Question {
  id: number;
  text: string;
  options: AnswerOption[];
  correctAnswer: number;
}

export interface AnswerOption {
  value: number;
  text: string;
}

export interface Lesson {
  id: number;
  title: string;
  content: string;
  highlights: string[];
  questions: Question[];
}

export interface Answers {
  [questionId: number]: number;
}

export type AppState = 'welcome' | 'lesson' | 'quiz' | 'progress';
