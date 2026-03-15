import { getTodaysChallenge } from "@/lib/supabase";
import ChallengeCard from "@/components/ChallengeCard";
import ShareCard from "@/components/ShareCard";
import StreakDisplay from "@/components/StreakDisplay";
import ClientHome from "./ClientHome";

export const revalidate = 60;

export default async function Home() {
  const challenge = await getTodaysChallenge();

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-6">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gold">WaYaSay</h1>
        <StreakDisplay />
      </header>

      {challenge ? (
        <>
          {/* Subtitle */}
          <p className="mb-6 text-center text-sm text-gray-400">
            {new Date(challenge.date + "T12:00:00").toLocaleDateString(
              "en-US",
              {
                weekday: "long",
                month: "long",
                day: "numeric",
              }
            )}{" "}
            &middot; Daily{" "}
            {challenge.dialect.charAt(0).toUpperCase() +
              challenge.dialect.slice(1)}{" "}
            Challenge
          </p>

          <ChallengeCard challenge={challenge} />

          {/* Share card wrapper (client component handles visibility) */}
          <ClientHome challenge={challenge} />
        </>
      ) : (
        <div className="mt-20 text-center">
          <p className="text-4xl">🏝️</p>
          <p className="mt-4 text-lg font-medium text-gray-300">
            No challenge today
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Check back tomorrow for a fresh one!
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav className="mt-10 flex justify-center gap-6 border-t border-surface pt-6 text-sm text-gray-400">
        <a href="/stats" className="hover:text-gold transition-colors">
          Stats
        </a>
        <a href="/archive" className="hover:text-gold transition-colors">
          Archive
        </a>
        <a href="/leaderboard" className="hover:text-gold transition-colors">
          Leaderboard
        </a>
        <a href="/about" className="hover:text-gold transition-colors">
          About
        </a>
      </nav>
    </main>
  );
}
