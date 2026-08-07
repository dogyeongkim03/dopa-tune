"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  FocusTimer,
  type FocusTimerEndPayload,
} from "@/components/FocusTimer";
import { SoundPlayer } from "@/components/SoundPlayer";
import {
  getAnalysis,
  getCheckIn,
  saveSessionDraft,
} from "@/lib/storage";
import type { AnalysisResult, CheckInData, FocusSession } from "@/types";

type SessionSourceData = {
  checkInData: CheckInData;
  analysis: AnalysisResult;
};

function subscribeToStorage(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getSessionSnapshot(): string | null {
  const checkInData = getCheckIn();
  const analysis = getAnalysis();

  if (!checkInData || !analysis) {
    return null;
  }

  return JSON.stringify({ checkInData, analysis });
}

function getServerSnapshot(): string | null {
  return null;
}

export function SessionView() {
  const router = useRouter();
  const snapshot = useSyncExternalStore(
    subscribeToStorage,
    getSessionSnapshot,
    getServerSnapshot,
  );

  const sourceData = useMemo<SessionSourceData | null>(() => {
    if (!snapshot) {
      return null;
    }

    try {
      return JSON.parse(snapshot) as SessionSourceData;
    } catch {
      return null;
    }
  }, [snapshot]);

  function handleEndSession(payload: FocusTimerEndPayload) {
    if (!sourceData) {
      return;
    }

    const { checkInData, analysis } = sourceData;
    const draft: FocusSession = {
      id: crypto.randomUUID(),
      selectedColor: checkInData.selectedColor,
      stateText: checkInData.stateText,
      goal: checkInData.goal,
      stressScore: analysis.stressScore,
      dopamineScore: analysis.dopamineScore,
      focusReadiness: analysis.focusReadiness,
      recommendedSound: analysis.recommendedSound,
      recommendationReason: analysis.recommendationReason,
      focusStrategy: analysis.focusStrategy,
      plannedMinutes: checkInData.focusMinutes,
      actualMinutes: Math.max(0, payload.actualMinutes),
      interruptedCount: payload.interruptedCount,
      startedAt: payload.startedAt,
      endedAt: payload.endedAt,
      createdAt: new Date().toISOString(),
    };

    saveSessionDraft(draft);
    router.push("/feedback");
  }

  if (!sourceData) {
    return (
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/70 bg-white/90 p-6 text-center shadow-card backdrop-blur sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Focus Session
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          체크인과 분석 데이터가 필요합니다
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
          현재 상태를 입력하고 분석을 완료하면 포커스 세션을 시작할 수
          있습니다.
        </p>
        <Link
          href="/check-in"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700"
        >
          체크인하러 가기
        </Link>
      </section>
    );
  }

  const { checkInData, analysis } = sourceData;

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Focus Session
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          추천 사운드와 함께 집중을 시작하세요
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          계획 시간은 {checkInData.focusMinutes}분입니다. 세션 시작 버튼을
          누르면 타이머가 움직입니다.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <FocusTimer
          plannedMinutes={checkInData.focusMinutes}
          onEndSession={handleEndSession}
        />
        <SoundPlayer sound={analysis.recommendedSound} />
      </div>

      <section className="rounded-[2rem] border border-slate-200 bg-white/92 p-6 shadow-sm sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-500">
          Session Strategy
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
          이번 세션 전략
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          {analysis.focusStrategy}
        </p>
      </section>
    </div>
  );
}
