"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard } from "@/components/KpiCard";
import { RecentSessionList } from "@/components/RecentSessionList";
import { createReportSummary } from "@/lib/report";
import { getSoundLabel } from "@/lib/recommendSound";
import { getSessions } from "@/lib/storage";
import type { FocusSession, SoundType } from "@/types";

function subscribeToStorage(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getSessionsSnapshot(): string {
  return JSON.stringify(getSessions());
}

function getServerSnapshot(): string {
  return "[]";
}

function formatShortDate(value: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
  }).format(new Date(value));
}

function buildDailyFocusChartData(sessions: FocusSession[]) {
  const grouped = sessions.reduce<Record<string, number>>((days, session) => {
    const key = new Date(session.createdAt).toISOString().slice(0, 10);
    days[key] = (days[key] ?? 0) + Math.max(0, session.actualMinutes);
    return days;
  }, {});

  return Object.entries(grouped)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, minutes]) => ({
      date: formatShortDate(date),
      minutes,
    }));
}

function buildSoundFocusChartData(sessions: FocusSession[]) {
  const grouped = sessions.reduce<
    Partial<Record<SoundType, { total: number; count: number }>>
  >((sounds, session) => {
    if (typeof session.focusRating !== "number") {
      return sounds;
    }

    const current = sounds[session.recommendedSound] ?? {
      total: 0,
      count: 0,
    };

    sounds[session.recommendedSound] = {
      total: current.total + session.focusRating,
      count: current.count + 1,
    };

    return sounds;
  }, {});

  return (Object.entries(grouped) as Array<
    [SoundType, { total: number; count: number }]
  >).map(([sound, value]) => ({
    sound: getSoundLabel(sound),
    rating:
      value.count > 0 ? Math.round((value.total / value.count) * 10) / 10 : 0,
  }));
}

export function ReportView() {
  const sessionsSnapshot = useSyncExternalStore(
    subscribeToStorage,
    getSessionsSnapshot,
    getServerSnapshot,
  );

  const sessions = useMemo<FocusSession[]>(() => {
    try {
      const parsed = JSON.parse(sessionsSnapshot) as FocusSession[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [sessionsSnapshot]);

  const summary = useMemo(() => createReportSummary(sessions), [sessions]);
  const dailyFocusData = useMemo(
    () => buildDailyFocusChartData(sessions),
    [sessions],
  );
  const soundFocusData = useMemo(
    () => buildSoundFocusChartData(sessions),
    [sessions],
  );

  if (sessions.length === 0) {
    return (
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/70 bg-white/90 p-6 text-center shadow-card backdrop-blur sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Report
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          아직 기록된 세션이 없습니다.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
          체크인부터 시작해 집중 세션을 완료하면 여기에 리포트가 쌓입니다.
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
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Report
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          포커스 리포트
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          완료한 세션을 기준으로 집중 시간, 사운드 만족도, 최근 흐름을
          정리했습니다.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="총 집중 시간"
          value={`${summary.totalFocusMinutes}분`}
          description={`${summary.sessionCount}개의 세션에서 누적된 실제 집중 시간입니다.`}
        />
        <KpiCard
          label="평균 집중도"
          value={`${summary.averageFocusRating}`}
          description="피드백에 남긴 집중도 점수의 평균입니다."
        />
        <KpiCard
          label="평균 사운드 만족도"
          value={`${summary.averageSoundSatisfaction}`}
          description="추천 사운드가 세션에 얼마나 잘 맞았는지의 평균입니다."
        />
        <KpiCard
          label="가장 잘 맞는 사운드"
          value={
            summary.bestSound ? getSoundLabel(summary.bestSound) : "기록 없음"
          }
          description="집중도 피드백과 사용 빈도를 기준으로 계산합니다."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[2rem] border border-slate-200 bg-white/94 p-6 shadow-card sm:p-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
              Focus Time
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
              날짜별 집중 시간
            </h2>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyFocusData}>
                <CartesianGrid stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" tickLine={false} />
                <YAxis stroke="#64748b" tickLine={false} />
                <Tooltip />
                <Bar dataKey="minutes" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-[2rem] border border-slate-200 bg-white/94 p-6 shadow-card sm:p-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-500">
              Sound Fit
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
              사운드별 평균 집중도
            </h2>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={soundFocusData}>
                <CartesianGrid stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="sound" stroke="#64748b" tickLine={false} />
                <YAxis stroke="#64748b" tickLine={false} domain={[0, 5]} />
                <Tooltip />
                <Bar dataKey="rating" fill="#14b8a6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <RecentSessionList sessions={summary.recentSessions} />
    </div>
  );
}
