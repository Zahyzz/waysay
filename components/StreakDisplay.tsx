"use client";

import { useEffect, useState } from "react";
import { getUserState, getStreakEmoji } from "@/lib/gameLogic";

interface StreakDisplayProps {
  streak?: number;
  bestStreak?: number;
}

export default function StreakDisplay({
  streak: propStreak,
  bestStreak: propBest,
}: StreakDisplayProps) {
  const [streak, setStreak] = useState(propStreak ?? 0);
  const [bestStreak, setBestStreak] = useState(propBest ?? 0);

  useEffect(() => {
    if (propStreak === undefined) {
      const state = getUserState();
      setStreak(state.streak);
      setBestStreak(state.best_streak);
    }
  }, [propStreak]);

  const emoji = getStreakEmoji(streak);

  return (
    <div className="text-right">
      <p className="text-lg font-bold text-gold">
        {emoji} {streak}
      </p>
      <p className="text-xs text-gray-400">
        Best: {bestStreak}
      </p>
    </div>
  );
}
