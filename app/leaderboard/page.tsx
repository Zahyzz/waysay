"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getUserState } from "@/lib/gameLogic";

interface LeaderEntry {
  id: string;
  name: string;
  streak: number;
  created_at: string;
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [userStreak, setUserStreak] = useState(0);

  async function fetchEntries() {
    const { data } = await supabase
      .from("leaderboard")
      .select("*")
      .order("streak", { ascending: false })
      .limit(20);

    if (data) setEntries(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchEntries();
    const state = getUserState();
    setUserStreak(state.streak);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || userStreak < 3) return;

    setSubmitting(true);
    const { error } = await supabase
      .from("leaderboard")
      .insert({ name: name.trim().slice(0, 20), streak: userStreak });

    if (error) {
      setMessage("Something went wrong. Try again.");
    } else {
      setMessage("Submitted!");
      setName("");
      fetchEntries();
    }

    setSubmitting(false);
    setTimeout(() => setMessage(null), 3000);
  }

  function getMedal(rank: number): string {
    if (rank === 0) return "\u{1F947}";
    if (rank === 1) return "\u{1F948}";
    if (rank === 2) return "\u{1F949}";
    return `${rank + 1}.`;
  }

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-6">
      <header className="mb-8 flex items-center justify-between">
        <a href="/" className="text-gold hover:underline">
          &larr; Back
        </a>
        <h1 className="text-2xl font-bold text-gold">Leaderboard</h1>
        <div className="w-12" />
      </header>

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : entries.length === 0 ? (
        <p className="text-center text-gray-400">
          No entries yet. Be the first!
        </p>
      ) : (
        <div className="mb-8 space-y-2">
          {entries.map((entry, i) => (
            <div
              key={entry.id}
              className="flex items-center justify-between rounded-lg bg-surface px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 text-center text-lg">{getMedal(i)}</span>
                <span className="font-medium">{entry.name}</span>
              </div>
              <span className="font-bold text-gold">
                {entry.streak} {entry.streak >= 3 ? "\u{1F525}" : ""}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Submit form */}
      <div className="rounded-xl bg-surface p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
          Submit Your Streak
        </h3>

        {userStreak < 3 ? (
          <p className="text-sm text-gray-400">
            You need a streak of at least 3 to submit. Current streak:{" "}
            {userStreak}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              maxLength={20}
              className="flex-1 rounded-lg bg-background px-3 py-2 text-sm text-white placeholder-gray-500 outline-none ring-1 ring-surface focus:ring-gold"
            />
            <button
              type="submit"
              disabled={submitting || !name.trim()}
              className="rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-background disabled:opacity-50"
            >
              {submitting ? "..." : "Submit"}
            </button>
          </form>
        )}

        {message && (
          <p className="mt-2 text-sm text-gold">{message}</p>
        )}
      </div>
    </main>
  );
}
