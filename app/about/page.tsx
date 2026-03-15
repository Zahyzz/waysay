"use client";

import { useState } from "react";

export default function AboutPage() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = "https://waysay.app";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "WaYaSay",
          text: "Daily Caribbean Patois challenge. Test your yard knowledge!",
          url,
        });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-6">
      <header className="mb-8 flex items-center justify-between">
        <a href="/" className="text-gold hover:underline">
          &larr; Back
        </a>
        <h1 className="text-2xl font-bold text-gold">About</h1>
        <div className="w-12" />
      </header>

      <div className="space-y-6">
        <div className="space-y-4 text-gray-300">
          <p>
            WaYaSay is a daily challenge game that celebrates Caribbean Patois
            and slang. Every day, you get a new phrase from across the Caribbean
            — Jamaican Patois, Trinidadian slang, Bajan dialect, Guyanese
            Creole — and your job is to guess what it means.
          </p>
          <p>
            Whether you grew up hearing these expressions from your grandparents,
            picked them up from dancehall music, or are discovering Caribbean
            culture for the first time, WaYaSay is designed to educate,
            entertain, and keep the language alive for the next generation.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-gold">
            How to Play
          </h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex gap-2">
              <span className="text-gold">1.</span>
              Read the Patois phrase (and listen to the audio if available).
            </li>
            <li className="flex gap-2">
              <span className="text-gold">2.</span>
              Pick the correct meaning from four options. One chance per day.
            </li>
            <li className="flex gap-2">
              <span className="text-gold">3.</span>
              Build your streak, share your results, and challenge your friends.
            </li>
          </ul>
        </div>

        <button
          onClick={handleShare}
          className="w-full rounded-lg bg-gold py-3 text-center font-semibold text-background transition-transform hover:scale-[1.02] active:scale-95"
        >
          {copied ? "Link Copied!" : "Share with a Friend"}
        </button>

        <p className="text-center text-sm text-gray-500">
          Built by{" "}
          <a
            href="https://instagram.com/waysay.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline"
          >
            @waysay.app
          </a>
        </p>
      </div>
    </main>
  );
}
