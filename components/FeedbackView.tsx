"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { RatingSelector } from "@/components/RatingSelector";
import { getSoundLabel } from "@/lib/recommendSound";
import {
  clearCurrentSession,
  getSessionDraft,
  saveFinalSession,
} from "@/lib/storage";
import type { FatigueChange, FocusSession } from "@/types";

const fatigueOptions: Array<{ value: FatigueChange; label: string }> = [
  { value: "decreased", label: "줄었어요" },
  { value: "same", label: "비슷해요" },
  { value: "increased", label: "늘었어요" },
];

function subscribeToStorage(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getDraftSnapshot(): string | null {
  const draft = getSessionDraft();
  return draft ? JSON.stringify(draft) : null;
}

function getServerSnapshot(): string | null {
  return null;
}

export function FeedbackView() {
  const router = useRouter();
  const [focusRating, setFocusRating] = useState<number | null>(null);
  const [soundSatisfaction, setSoundSatisfaction] = useState<number | null>(
    null,
  );
  const [fatigueChange, setFatigueChange] = useState<FatigueChange | null>(
    null,
  );
  const [reflection, setReflection] = useState("");

  const draftSnapshot = useSyncExternalStore(
    subscribeToStorage,
    getDraftSnapshot,
    getServerSnapshot,
  );

  const sessionDraft = useMemo<FocusSession | null>(() => {
    if (!draftSnapshot) {
      return null;
    }

    try {
      return JSON.parse(draftSnapshot) as FocusSession;
    } catch {
      return null;
    }
  }, [draftSnapshot]);

  const canSubmit =
    focusRating !== null &&
    soundSatisfaction !== null &&
    fatigueChange !== null &&
    sessionDraft !== null;

  function handleSubmit() {
    if (!canSubmit || !sessionDraft) {
      return;
    }

    const finalSession: FocusSession = {
      ...sessionDraft,
      focusRating,
      soundSatisfaction,
      fatigueChange,
      reflection: reflection.trim() || undefined,
    };

    saveFinalSession(finalSession);
    clearCurrentSession();
    router.push("/report");
  }

  if (!sessionDraft) {
    return (
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/70 bg-white/90 p-6 text-center shadow-card backdrop-blur sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Feedback
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          저장할 세션이 없습니다
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
          포커스 세션을 먼저 종료하면 피드백을 남길 수 있습니다.
        </p>
        <Link
          href="/check-in"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700"
        >
          새 세션 시작하기
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Feedback
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          세션 피드백을 남겨주세요
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          짧은 회고가 다음 리포트와 사운드 선택을 더 선명하게 만들어 줍니다.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">실제 집중</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">
            {sessionDraft.actualMinutes}분
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">방해받음</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">
            {sessionDraft.interruptedCount}회
          </p>
        </div>
        <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 shadow-sm">
          <p className="text-sm font-semibold text-teal-700">추천 사운드</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {getSoundLabel(sessionDraft.recommendedSound)}
          </p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-white/94 p-6 shadow-card sm:p-8">
        <div className="space-y-8">
          <RatingSelector
            label="이번 세션의 집중도"
            value={focusRating}
            onChange={setFocusRating}
          />

          <RatingSelector
            label="추천 사운드 만족도"
            value={soundSatisfaction}
            onChange={setSoundSatisfaction}
          />

          <fieldset>
            <legend className="text-lg font-bold text-slate-950">
              세션 후 피로감 변화
            </legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {fatigueOptions.map((option) => {
                const isSelected = fatigueChange === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFatigueChange(option.value)}
                    aria-pressed={isSelected}
                    className={`min-h-12 rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                      isSelected
                        ? "border-teal-200 bg-teal-500 text-white shadow-soft"
                        : "border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="block">
            <span className="text-lg font-bold text-slate-950">짧은 회고</span>
            <textarea
              value={reflection}
              onChange={(event) => setReflection(event.target.value)}
              rows={4}
              placeholder="예: 초반 5분은 산만했지만 사운드를 켜고 나서 작업 흐름이 안정됐어요."
              className="mt-4 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />
          </label>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
          <Link
            href="/session"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            세션으로 돌아가기
          </Link>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            저장하고 리포트 보기
          </button>
        </div>
      </section>
    </div>
  );
}
