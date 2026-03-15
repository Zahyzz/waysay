"use client";

import { useEffect, useState } from "react";
import type { UserState } from "@/lib/types";
import { getUserState, getStreakEmoji } from "@/lib/gameLogic";

function getLast14Days(): string[] {
  const days: string[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

export default function StatsPage() {
  const [state, setState] = useState<UserState | null>(null);

  useEffect(() => {
    setState(getUserState());
  }, []);

  if (!state) {
    return (
      <main className="mx-auto min-h-screen max-w-lg px-4 py-6">
        <p className="text-center text-gray-400">Loading...</p>
      </main>
    );
  }

  const accuracy =
    state.total_played > 0
      ? Math.round((state.total_correct / state.total_played) * 100)
      : 0;

  const days = getLast14Days();

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-6">
      <header className="mb-8 flex items-center justify-between">
        <a href="/" className="text-gold hover:underline">
          &larr; Back
        </a>
        <h1 className="text-2xl font-bold text-gold">Stats</h1>
        <div className="w-12" />
      </header>

      {/* Big numbers */}
      <div className="mb-8 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-surface p-5 text-center">
          <p className="text-3xl font-bold text-gold">
            {getStreakEmoji(state.streak)} {state.streak}
          </p>
          <p className="mt-1 text-xs text-gray-400">Current Streak</p>
        </div>
        <div className="rounded-xl bg-surface p-5 text-center">
          <p className="text-3xl font-bold text-gold">{state.best_streak}</p>
          <p className="mt-1 text-xs text-gray-400">Best Streak</p>
        </div>
        <div className="rounded-xl bg-surface p-5 text-center">
          <p className="text-3xl font-bold">{state.total_played}</p>
          <p className="mt-1 text-xs text-gray-400">Played</p>
        </div>
        <div className="rounded-xl bg-surface p-5 text-center">
          <p className="text-3xl font-bold">{accuracy}%</p>
          <p className="mt-1 text-xs text-gray-400">Accuracy</p>
        </div>
      </div>

      {/* Calendar grid */}
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
        Last 14 Days
      </h2>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const attempt = state.attempts[day];
          let emoji = "\u2B1C"; // white square (not played)
          if (attempt) {
            emoji = attempt.correct ? "\u{1F7E9}" : "\u{1F7E5}";
          }
          return (
            <div key={day} className="text-center" title={day}>
              <span className="text-xl">{emoji}</span>
              <p className="text-[10px] text-gray-500">
                {new Date(day + "T12:00:00").getDate()}
              </p>
            </div>
          );
        })}
      </div>
    </main>
  );
}
