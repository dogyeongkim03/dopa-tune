"use client";

import Link from "next/link";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { ScoreCard } from "@/components/ScoreCard";
import { SoundCard } from "@/components/SoundCard";
import { analyzeState } from "@/lib/analyzeState";
import { getCheckIn, saveAnalysis } from "@/lib/storage";
import type { AnalysisResult, CheckInData } from "@/types";

function getStressDescription(score: number): string {
  if (score >= 75) {
    return "긴장과 부담이 높게 감지되어 먼저 안정화가 필요해 보입니다.";
  }

  if (score <= 35) {
    return "부담이 비교적 낮아 집중 흐름을 만들기 좋은 상태입니다.";
  }

  return "작업 전 짧은 정리 시간을 거치면 더 안정적으로 시작할 수 있습니다.";
}

function getDopamineDescription(score: number): string {
  if (score >= 80) {
    return "자극 노출이 커서 차분한 전환이 필요한 상태로 보입니다.";
  }

  if (score <= 35) {
    return "자극 과부하 신호가 낮아 안정적인 시작이 가능합니다.";
  }

  return "자극을 줄이고 한 가지 작업으로 좁히면 몰입이 쉬워집니다.";
}

function getReadinessDescription(score: number): string {
  if (score >= 70) {
    return "바로 집중 세션을 시작하기 좋은 준비도가 보입니다.";
  }

  if (score <= 35) {
    return "작은 목표로 시작해 진입 부담을 낮추는 편이 좋습니다.";
  }

  return "시작 루틴을 짧게 만든 뒤 집중으로 넘어가기 적절합니다.";
}

function subscribeToStorage(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getCheckInSnapshot(): string | null {
  const checkInData = getCheckIn();
  return checkInData ? JSON.stringify(checkInData) : null;
}

function getServerSnapshot(): string | null {
  return null;
}

export function AnalysisView() {
  const checkInSnapshot = useSyncExternalStore(
    subscribeToStorage,
    getCheckInSnapshot,
    getServerSnapshot,
  );

  const checkInData = useMemo<CheckInData | null>(() => {
    if (!checkInSnapshot) {
      return null;
    }

    try {
      return JSON.parse(checkInSnapshot) as CheckInData;
    } catch {
      return null;
    }
  }, [checkInSnapshot]);

  const analysis = useMemo<AnalysisResult | null>(() => {
    return checkInData ? analyzeState(checkInData) : null;
  }, [checkInData]);

  useEffect(() => {
    if (analysis) {
      saveAnalysis(analysis);
    }
  }, [analysis]);

  if (!analysis) {
    return (
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/70 bg-white/90 p-6 text-center shadow-card backdrop-blur sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Analysis
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          체크인 데이터가 필요합니다
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
          현재 상태를 먼저 입력하면 Dopa Tune이 집중 준비도와 추천 사운드를
          분석합니다.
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

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Analysis
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          현재 집중 상태 분석
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          입력한 감정 색상과 상태 텍스트를 기준으로 이번 세션에 필요한
          집중 조건을 정리했습니다.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <ScoreCard
          title="스트레스 지수"
          score={analysis.stressScore}
          description={getStressDescription(analysis.stressScore)}
          tone="violet"
        />
        <ScoreCard
          title="도파민 과부하 지수"
          score={analysis.dopamineScore}
          description={getDopamineDescription(analysis.dopamineScore)}
          tone="indigo"
        />
        <ScoreCard
          title="집중 준비도"
          score={analysis.focusReadiness}
          description={getReadinessDescription(analysis.focusReadiness)}
          tone="teal"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <article className="rounded-[2rem] border border-slate-200 bg-white/92 p-6 shadow-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
            Summary
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
            현재 상태 요약
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            {analysis.stateSummary}
          </p>
        </article>

        <SoundCard
          sound={analysis.recommendedSound}
          reason={analysis.recommendationReason}
        />
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-white/92 p-6 shadow-sm sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-500">
          Strategy
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
          집중 전략
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          {analysis.focusStrategy}
        </p>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/check-in"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
        >
          다시 체크인하기
        </Link>
        <Link
          href="/session"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700"
        >
          포커스 세션 시작하기
        </Link>
      </div>
    </div>
  );
}
