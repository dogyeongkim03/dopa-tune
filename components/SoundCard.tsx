import { getSoundLabel } from "@/lib/recommendSound";
import type { SoundType } from "@/types";

type SoundCardProps = {
  sound: SoundType;
  reason: string;
};

export function SoundCard({ sound, reason }: SoundCardProps) {
  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-indigo-200 bg-gradient-to-br from-indigo-600 via-violet to-teal-500 p-6 text-white shadow-soft sm:p-8">
      <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
      <div className="relative">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">
          Recommended Sound
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {getSoundLabel(sound)}
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/82 sm:text-base">
          {reason}
        </p>
        <div className="mt-6 inline-flex rounded-full bg-white/16 px-4 py-2 text-sm font-bold text-white">
          이번 세션의 기본 사운드
        </div>
      </div>
    </article>
  );
}
