import type { UserState, AttemptResult } from "./types";

const STORAGE_KEY = "waysay_user_state";

const DEFAULT_STATE: UserState = {
  streak: 0,
  best_streak: 0,
  total_played: 0,
  total_correct: 0,
  last_played: null,
  attempts: {},
};

export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

function getYesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function getUserState(): UserState {
  if (typeof window === "undefined") return { ...DEFAULT_STATE };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return JSON.parse(raw) as UserState;
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveUserState(state: UserState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function recordAttempt(
  date: string,
  result: AttemptResult
): UserState {
  const state = getUserState();

  // Don't overwrite existing attempts
  if (state.attempts[date]) return state;

  state.attempts[date] = result;
  state.total_played += 1;

  if (result.correct) {
    state.total_correct += 1;

    const yesterday = getYesterdayString();
    const isConsecutive =
      state.last_played === yesterday || state.last_played === null;

    if (isConsecutive) {
      state.streak += 1;
    } else {
      state.streak = 1;
    }

    if (state.streak > state.best_streak) {
      state.best_streak = state.streak;
    }
  } else {
    state.streak = 0;
  }

  state.last_played = date;
  saveUserState(state);
  return state;
}

export function hasPlayedToday(state: UserState): boolean {
  return state.last_played === getTodayString();
}

export function getStreakEmoji(streak: number): string {
  if (streak >= 3) return "\u{1F525}";
  if (streak >= 1) return "\u2B50";
  return "";
}

export function getDialectFlag(
  dialect: string
): string {
  const flags: Record<string, string> = {
    jamaican: "\u{1F1EF}\u{1F1F2}",
    trinidadian: "\u{1F1F9}\u{1F1F9}",
    bajan: "\u{1F1E7}\u{1F1E7}",
    guyanese: "\u{1F1EC}\u{1F1FE}",
  };
  return flags[dialect] ?? "";
}

export function getDifficultyColor(
  difficulty: string
): string {
  switch (difficulty) {
    case "easy":
      return "bg-green-500";
    case "medium":
      return "bg-yellow-500";
    case "hard":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
}
