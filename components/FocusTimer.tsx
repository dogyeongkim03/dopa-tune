"use client";

import { useEffect, useMemo, useState } from "react";

export type FocusTimerEndPayload = {
  actualMinutes: number;
  interruptedCount: number;
  startedAt: string;
  endedAt: string;
};

type FocusTimerProps = {
  plannedMinutes: number;
  onEndSession: (payload: FocusTimerEndPayload) => void;
};

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0",
  )}`;
}

export function FocusTimer({ plannedMinutes, onEndSession }: FocusTimerProps) {
  const plannedSeconds = useMemo(() => plannedMinutes * 60, [plannedMinutes]);
  const [remainingSeconds, setRemainingSeconds] = useState(plannedSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [interruptedCount, setInterruptedCount] = useState(0);
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const hasStarted = startedAt !== null;
  const isComplete = hasStarted && remainingSeconds === 0;
  const actualMinutes = Math.max(0, Math.floor(elapsedSeconds / 60));

  useEffect(() => {
    if (!isRunning || remainingSeconds <= 0) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((current) => current + 1);
      setRemainingSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isRunning, remainingSeconds]);

  function handleStart() {
    setStartedAt(new Date().toISOString());
    setIsRunning(true);
  }

  function handlePause() {
    setIsRunning(false);
  }

  function handleResume() {
    if (remainingSeconds > 0) {
      setIsRunning(true);
    }
  }

  function handleInterrupt() {
    setInterruptedCount((current) => current + 1);
  }

  function handleEndSession() {
    if (!startedAt) {
      return;
    }

    setIsRunning(false);
    onEndSession({
      actualMinutes,
      interruptedCount,
      startedAt,
      endedAt: new Date().toISOString(),
    });
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/94 p-6 shadow-card sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
            Focus Timer
          </p>
          <h2 className="mt-4 text-7xl font-bold tracking-tight text-slate-950 sm:text-8xl">
            {formatTime(remainingSeconds)}
          </h2>
        </div>

        <span
          className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-bold ${
            isComplete
              ? "bg-teal-50 text-teal-700"
              : isRunning
                ? "bg-indigo-50 text-indigo-700"
                : hasStarted
                  ? "bg-amber-50 text-amber-700"
                  : "bg-slate-100 text-slate-600"
          }`}
        >
          {isComplete
            ? "완료"
            : isRunning
              ? "진행 중"
              : hasStarted
                ? "일시정지"
                : "시작 전"}
        </span>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-500">계획 시간</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {plannedMinutes}분
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-500">진행 시간</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {formatTime(elapsedSeconds)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-500">방해받음</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">
            {interruptedCount}회
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {!hasStarted ? (
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700"
          >
            세션 시작
          </button>
        ) : null}

        {hasStarted && isRunning && !isComplete ? (
          <button
            type="button"
            onClick={handlePause}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            일시정지
          </button>
        ) : null}

        {hasStarted && !isRunning && !isComplete ? (
          <button
            type="button"
            onClick={handleResume}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700"
          >
            재개
          </button>
        ) : null}

        {hasStarted ? (
          <button
            type="button"
            onClick={handleInterrupt}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 px-6 py-3 text-sm font-bold text-amber-700 transition hover:bg-amber-100"
          >
            방해받음
          </button>
        ) : null}

        <button
          type="button"
          onClick={handleEndSession}
          disabled={!hasStarted}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-slate-800 px-7 py-3 text-sm font-bold text-white transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          세션 종료
        </button>
      </div>
    </section>
  );
}
