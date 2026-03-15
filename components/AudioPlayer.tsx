"use client";

import { useState, useRef, useCallback } from "react";

interface AudioPlayerProps {
  audioUrl: string;
}

export default function AudioPlayer({ audioUrl }: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(audioUrl);
      audio.addEventListener("ended", () => setPlaying(false));
      audio.addEventListener("error", () => {
        setHasError(true);
        setPlaying(false);
      });
      audioRef.current = audio;
    }

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        setHasError(true);
        setPlaying(false);
      });
      setPlaying(true);
    }
  }, [audioUrl, playing]);

  if (hasError) return null;

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2 rounded-lg bg-surface px-4 py-2 text-sm text-gold transition-colors hover:bg-surface/80"
      aria-label={playing ? "Pause audio" : "Play audio"}
    >
      <span className="text-xl">{playing ? "\u23F8\uFE0F" : "\u{1F50A}"}</span>
      <span>{playing ? "Pause" : "Listen"}</span>
    </button>
  );
}
