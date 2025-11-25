
export type TrackId = string;

export interface Track {
  id: TrackId;
  title: string;
  description: string;
  icon: string; // Emoji or Lucide icon name fallback
  logo?: string; // URL to official SVG logo
  color: string; // Tailwind color class base (e.g., 'green', 'yellow')
  totalLevels: number;
}

export type QuestionType = 'multiple-choice' | 'fill-blank' | 'drag-drop';

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  codeSnippet?: string;
  options: Option[]; // For multiple choice or drag-drop pool
  correctAnswer: string | string[]; // ID of the correct option(s)
  explanation: string;
}

export interface Level {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  xpReward: number;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  levels: Level[];
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastLoginDate: string; // ISO Date string
  completedLevels: string[]; // List of level IDs
  currentTrackId: TrackId | null;
  hearts: number; // Just for visual flair, infinite in this version
}
