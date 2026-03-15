"use client";

import { useState, useEffect, useMemo } from "react";
import type { Challenge, AttemptResult } from "@/lib/types";
import {
  getUserState,
  hasPlayedToday as checkPlayedToday,
  recordAttempt,
  getTodayString,
  getDialectFlag,
  getDifficultyColor,
} from "@/lib/gameLogic";
import AudioPlayer from "./AudioPlayer";

interface ChallengeCardProps {
  challenge: Challenge;
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [playedToday, setPlayedToday] = useState(false);

  // Shuffle options once on mount, stable across re-renders
  const options = useMemo(() => {
    return shuffleArray([
      challenge.correct_meaning,
      ...challenge.wrong_options,
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.id]);

  useEffect(() => {
    const state = getUserState();
    if (checkPlayedToday(state)) {
      setPlayedToday(true);
      const todayAttempt = state.attempts[getTodayString()];
      if (todayAttempt) {
        setSelectedAnswer(todayAttempt.selected_answer);
        setRevealed(true);
      }
    }
  }, []);

  function handleAnswer(answer: string) {
    if (revealed || playedToday) return;

    const correct = answer === challenge.correct_meaning;
    const result: AttemptResult = {
      correct,
      selected_answer: answer,
      completed_at: new Date().toISOString(),
    };

    setSelectedAnswer(answer);
    setRevealed(true);
    setPlayedToday(true);
    recordAttempt(getTodayString(), result);

    // Trigger a storage event so StreakDisplay updates
    window.dispatchEvent(new Event("streak-update"));
  }

  function getButtonClasses(option: string): string {
    const base =
      "w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-all duration-200";

    if (!revealed) {
      return `${base} bg-surface text-white hover:bg-surface/70 hover:ring-1 hover:ring-gold/50`;
    }

    if (option === challenge.correct_meaning) {
      return `${base} bg-green-500/20 text-green-400 ring-1 ring-green-500`;
    }

    if (option === selectedAnswer && option !== challenge.correct_meaning) {
      return `${base} bg-red-500/20 text-red-400 ring-1 ring-red-500`;
    }

    return `${base} bg-surface/50 text-gray-500`;
  }

  const flag = getDialectFlag(challenge.dialect);
  const diffColor = getDifficultyColor(challenge.difficulty);

  return (
    <div className="mx-auto max-w-lg space-y-5">
      {/* Header badges */}
      <div className="flex items-center justify-between">
        <span className="text-2xl" title={challenge.dialect}>
          {flag}
        </span>
        <span
          className={`inline-block h-3 w-3 rounded-full ${diffColor}`}
          title={challenge.difficulty}
        />
      </div>

      {/* Phrase */}
      <div className="text-center">
        <p className="text-2xl font-bold leading-tight sm:text-3xl">
          &ldquo;{challenge.phrase}&rdquo;
        </p>
        {challenge.phonetic && (
          <p className="mt-1 text-sm text-gray-400">/{challenge.phonetic}/</p>
        )}
      </div>

      {/* Audio */}
      {challenge.audio_url && (
        <div className="flex justify-center">
          <AudioPlayer audioUrl={challenge.audio_url} />
        </div>
      )}

      {/* Answer options */}
      <div className="space-y-3">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            disabled={revealed}
            className={getButtonClasses(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Cultural context reveal */}
      {revealed && (
        <div className="animate-slideDown rounded-xl bg-surface p-5">
          <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold">
            Cultural Context
          </h4>
          <p className="mb-3 text-sm leading-relaxed text-gray-300">
            {challenge.cultural_context}
          </p>
          <div className="rounded-lg bg-background/50 p-3">
            <p className="text-sm italic text-gray-400">
              &ldquo;{challenge.example_sentence}&rdquo;
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
