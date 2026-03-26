
export interface VisitData {
  id: number;
  title: string;
  subtitle: string;
  content: string;
  bibleVerse?: string;
  bibleExplanation?: string;
}

export type AppView = 'home' | 'visit' | 'about';

export interface UserProgress {
  currentVisit: number; // 1-40
  completed: number[];
}
