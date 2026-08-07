"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ColorPicker } from "@/components/ColorPicker";
import { FocusTimeSelector } from "@/components/FocusTimeSelector";
import { GoalSelector } from "@/components/GoalSelector";
import { saveCheckIn } from "@/lib/storage";
import type { CheckInData, EmotionColor, GoalType } from "@/types";

export function CheckInForm() {
  const router = useRouter();
  const [selectedColor, setSelectedColor] = useState<EmotionColor | null>(null);
  const [stateText, setStateText] = useState("");
  const [goal, setGoal] = useState<GoalType | null>(null);
  const [focusMinutes, setFocusMinutes] = useState<number | null>(null);

  const isReady =
    selectedColor !== null &&
    stateText.trim().length > 0 &&
    goal !== null &&
    focusMinutes !== null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isReady || selectedColor === null || goal === null || focusMinutes === null) {
      return;
    }

    const checkInData: CheckInData = {
      selectedColor,
      stateText: stateText.trim(),
      goal,
      focusMinutes,
      createdAt: new Date().toISOString(),
    };

    saveCheckIn(checkInData);
    router.push("/analysis");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-slate-200 bg-white/92 p-5 shadow-card backdrop-blur sm:p-8"
    >
      <div className="space-y-8">
        <fieldset>
          <legend className="text-lg font-bold text-slate-950">
            감정 색상
          </legend>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            지금 기분에 가장 가까운 색을 선택해 주세요.
          </p>
          <div className="mt-4">
            <ColorPicker value={selectedColor} onChange={setSelectedColor} />
          </div>
        </fieldset>

        <label className="block">
          <span className="text-lg font-bold text-slate-950">현재 상태</span>
          <span className="mt-2 block text-sm leading-6 text-slate-500">
            짧게 적어도 괜찮습니다. 지금 머릿속 상태를 그대로 남겨 주세요.
          </span>
          <textarea
            value={stateText}
            onChange={(event) => setStateText(event.target.value)}
            rows={5}
            placeholder="예: 오전 내내 쇼츠를 봐서 산만하고, 해야 할 일을 미루고 있어요."
            className="mt-4 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
        </label>

        <fieldset>
          <legend className="text-lg font-bold text-slate-950">목표</legend>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            이번 세션에서 가장 가까운 작업 유형을 선택해 주세요.
          </p>
          <div className="mt-4">
            <GoalSelector value={goal} onChange={setGoal} />
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-lg font-bold text-slate-950">
            집중 시간
          </legend>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            지금 부담 없이 시작할 수 있는 길이를 고르세요.
          </p>
          <div className="mt-4">
            <FocusTimeSelector
              value={focusMinutes}
              onChange={setFocusMinutes}
            />
          </div>
        </fieldset>
      </div>

      <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
        <button
          type="submit"
          disabled={!isReady}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 sm:w-auto"
        >
          분석 시작하기
        </button>
      </div>
    </form>
  );
}
