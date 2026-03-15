export interface Challenge {
  id: string;
  date: string; // YYYY-MM-DD
  phrase: string;
  phonetic?: string;
  difficulty: "easy" | "medium" | "hard";
  dialect: "jamaican" | "trinidadian" | "bajan" | "guyanese";
  correct_meaning: string;
  wrong_options: string[]; // exactly 3
  cultural_context: string;
  example_sentence: string;
  audio_url?: string;
}

export interface AttemptResult {
  correct: boolean;
  selected_answer: string;
  completed_at: string;
}

export interface UserState {
  streak: number;
  best_streak: number;
  total_played: number;
  total_correct: number;
  last_played: string | null; // YYYY-MM-DD
  attempts: Record<string, AttemptResult>; // date -> result
}

export interface ShareData {
  phrase: string;
  correct: boolean;
  date: string;
  dialect: string;
}
