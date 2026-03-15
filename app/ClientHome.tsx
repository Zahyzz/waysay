"use client";

import { useEffect, useState } from "react";
import type { Challenge } from "@/lib/types";
import { getUserState, hasPlayedToday, getTodayString } from "@/lib/gameLogic";
import ShareCard from "@/components/ShareCard";

interface ClientHomeProps {
  challenge: Challenge;
}

export default function ClientHome({ challenge }: ClientHomeProps) {
  const [showShare, setShowShare] = useState(false);
  const [correct, setCorrect] = useState(false);

  function checkState() {
    const state = getUserState();
    if (hasPlayedToday(state)) {
      setShowShare(true);
      const attempt = state.attempts[getTodayString()];
      if (attempt) {
        setCorrect(attempt.correct);
      }
    }
  }

  useEffect(() => {
    checkState();

    // Listen for updates from ChallengeCard
    const handler = () => checkState();
    window.addEventListener("streak-update", handler);
    return () => window.removeEventListener("streak-update", handler);
  }, []);

  if (!showShare) return null;

  return (
    <ShareCard
      data={{
        phrase: challenge.phrase,
        correct,
        date: challenge.date,
        dialect: challenge.dialect,
      }}
    />
  );
}
