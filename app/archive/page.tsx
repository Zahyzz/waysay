"use client";

import { useEffect, useState } from "react";
import type { Challenge } from "@/lib/types";
import { supabase } from "@/lib/supabase";
import { getUserState, getDialectFlag, getDifficultyColor } from "@/lib/gameLogic";

export default function ArchivePage() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<Record<string, { correct: boolean } | undefined>>({});

  useEffect(() => {
    async function load() {
      const today = new Date().toISOString().split("T")[0];
      const { data } = await supabase
        .from("challenges")
        .select("*")
        .lt("date", today)
        .order("date", { ascending: false })
        .limit(7);

      if (data) setChallenges(data as Challenge[]);

      const state = getUserState();
      const mapped: Record<string, { correct: boolean } | undefined> = {};
      for (const [date, attempt] of Object.entries(state.attempts)) {
        mapped[date] = { correct: attempt.correct };
      }
      setAttempts(mapped);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-6">
      <header className="mb-8 flex items-center justify-between">
        <a href="/" className="text-gold hover:underline">
          &larr; Back
        </a>
        <h1 className="text-2xl font-bold text-gold">Archive</h1>
        <div className="w-12" />
      </header>

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : challenges.length === 0 ? (
        <p className="text-center text-gray-400">
          No past challenges yet. Check back tomorrow!
        </p>
      ) : (
        <div className="space-y-3">
          {challenges.map((c) => {
            const isExpanded = expanded === c.id;
            const attempt = attempts[c.date];
            const flag = getDialectFlag(c.dialect);
            const diffColor = getDifficultyColor(c.difficulty);

            return (
              <div key={c.id} className="rounded-xl bg-surface overflow-hidden">
                <button
                  onClick={() => setExpanded(isExpanded ? null : c.id)}
                  className="flex w-full items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{flag}</span>
                    <div>
                      <p className="font-semibold">
                        &ldquo;{c.phrase}&rdquo;
                      </p>
                      <p className="text-xs text-gray-400">{c.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {attempt && (
                      <span>
                        {attempt.correct ? "\u{1F7E9}" : "\u{1F7E5}"}
                      </span>
                    )}
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${diffColor}`}
                    />
                    <span className="text-gray-400">
                      {isExpanded ? "\u25B2" : "\u25BC"}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="animate-slideDown border-t border-background/50 px-4 pb-4 pt-3">
                    <p className="mb-2 text-sm">
                      <span className="font-medium text-gold">Answer: </span>
                      {c.correct_meaning}
                    </p>
                    <p className="mb-2 text-sm text-gray-300">
                      {c.cultural_context}
                    </p>
                    <p className="text-sm italic text-gray-400">
                      &ldquo;{c.example_sentence}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
