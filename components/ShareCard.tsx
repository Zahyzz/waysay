"use client";

import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import type { ShareData } from "@/lib/types";
import { getDialectFlag } from "@/lib/gameLogic";

interface ShareCardProps {
  data: ShareData;
}

export default function ShareCard({ data }: ShareCardProps) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  async function handleShare() {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });

      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], "waysay-result.png", {
        type: "image/png",
      });

      if (navigator.share) {
        await navigator.share({
          title: "WaYaSay Daily Challenge",
          text: `I ${data.correct ? "got it right" : "missed it"} on WaYaSay!`,
          files: [file],
        });
      } else {
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "waysay-result.png";
        link.click();
      }

      setFeedback("Shared!");
    } catch {
      // User cancelled share or download failed
      setFeedback("Saved!");
    }

    setTimeout(() => setFeedback(null), 2000);
  }

  const flag = getDialectFlag(data.dialect);

  return (
    <div className="mt-6 space-y-4">
      <div
        ref={cardRef}
        className="mx-auto max-w-sm rounded-xl border-2 border-gold bg-background p-6"
      >
        <h3 className="mb-1 text-center text-2xl font-bold text-gold">
          WaYaSay
        </h3>
        <p className="mb-4 text-center text-xs text-gray-400">{data.date}</p>

        <p className="mb-3 text-center text-xl font-semibold">
          &ldquo;{data.phrase}&rdquo;
        </p>

        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="text-3xl">
            {data.correct ? "\u{1F7E9}" : "\u{1F7E5}"}
          </span>
          <span className="text-lg font-medium">
            {data.correct ? "\u2705 Got it!" : "\u274C Missed it"}
          </span>
        </div>

        <p className="mb-4 text-center text-2xl">{flag}</p>

        <p className="text-center text-xs text-gray-500">waysay.app</p>
      </div>

      <button
        onClick={handleShare}
        className="mx-auto block rounded-lg bg-gold px-6 py-3 font-semibold text-background transition-transform hover:scale-105 active:scale-95"
      >
        {feedback ?? "Share Results"}
      </button>
    </div>
  );
}
