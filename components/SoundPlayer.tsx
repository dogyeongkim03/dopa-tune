"use client";

import { useEffect, useState } from "react";
import {
  setNoiseVolume,
  startNoise,
  stopNoise,
} from "@/lib/audioEngine";
import { getSoundLabel } from "@/lib/recommendSound";
import type { SoundType } from "@/types";

type SoundPlayerProps = {
  sound: SoundType;
};

export function SoundPlayer({ sound }: SoundPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);

  useEffect(() => {
    return () => {
      stopNoise();
    };
  }, []);

  function handlePlay() {
    startNoise(sound, volume);
    setIsPlaying(true);
  }

  function handleStop() {
    stopNoise();
    setIsPlaying(false);
  }

  function handleVolumeChange(nextVolume: number) {
    setVolume(nextVolume);
    setNoiseVolume(nextVolume);
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/94 p-6 shadow-card sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-500">
            Sound Player
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            {getSoundLabel(sound)}
          </h2>
        </div>

        <span
          className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-bold ${
            isPlaying
              ? "bg-teal-50 text-teal-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {isPlaying ? "재생 중" : "정지됨"}
        </span>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-teal-600"
        >
          재생
        </button>
        <button
          type="button"
          onClick={handleStop}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
        >
          정지
        </button>
      </div>

      <label className="mt-7 block rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-bold text-slate-800">볼륨</span>
          <span className="text-sm font-bold text-teal-700">
            {Math.round(volume * 100)}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => handleVolumeChange(Number(event.target.value))}
          className="mt-4 w-full accent-teal-500"
        />
      </label>
    </section>
  );
}
